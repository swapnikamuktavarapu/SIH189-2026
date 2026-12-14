import React, { useEffect, useRef, useState } from 'react';
import cytoscape from 'cytoscape';
import { 
  ZoomIn, 
  ZoomOut, 
  Maximize2, 
  RotateCcw, 
  Sliders, 
  Layers,
  Sparkles,
  AlertTriangle,
  Info,
  Activity
} from 'lucide-react';

const NODE_COLORS = {
  Person: '#0284c7',       // Sky
  Vehicle: '#059669',      // Emerald
  BankAccount: '#d97706',  // Amber
  Location: '#e11d48',     // Rose
  Organization: '#7c3aed'  // Violet
};

export default function GraphCanvas({
  graphData,
  selectedNodeId,
  onSelectNode,
  onClearSelection
}) {
  const containerRef = useRef(null);
  const cyRef = useRef(null);
  const [activeLayout, setActiveLayout] = useState('cose');
  const [hoveredInfo, setHoveredInfo] = useState(null);

  // Initialize and update Cytoscape instance
  useEffect(() => {
    if (!containerRef.current || !graphData?.nodes) return;

    // Convert API nodes to Cytoscape elements
    const elements = [
      ...graphData.nodes.map(n => ({
        data: {
          id: n.id,
          label: n.label,
          type: n.type,
          risk: n.risk_score,
          degree: n.degree,
          betweenness: n.betweenness,
          is_bridge: n.is_bridge,
          is_anomaly: n.is_anomaly,
          community: n.community,
          color: NODE_COLORS[n.type] || '#64748b'
        }
      })),
      ...graphData.edges.map(e => ({
        data: {
          id: e.id,
          source: e.source,
          target: e.target,
          label: e.label,
          weight: e.weight,
          is_anomalous: e.is_anomalous,
          amount_inr: e.properties?.amount_inr,
          duration_sec: e.properties?.duration_sec
        }
      }))
    ];

    // Destroy existing instance
    if (cyRef.current) {
      cyRef.current.destroy();
    }

    // Initialize Cytoscape
    const cy = cytoscape({
      container: containerRef.current,
      elements,
      style: [
        // Default Node Style
        {
          selector: 'node',
          style: {
            'background-color': 'data(color)',
            'label': 'data(label)',
            'color': '#f8fafc',
            'font-size': '11px',
            'font-family': 'Plus Jakarta Sans, sans-serif',
            'font-weight': 600,
            'text-valign': 'bottom',
            'text-margin-y': 5,
            'text-background-color': '#020617',
            'text-background-opacity': 0.85,
            'text-background-padding': '3px',
            'text-background-shape': 'roundrectangle',
            'width': 'mapData(degree, 0, 0.25, 26, 48)',
            'height': 'mapData(degree, 0, 0.25, 26, 48)',
            'border-width': 2,
            'border-color': '#0f172a',
            'transition-property': 'background-color, border-color, width, height, opacity',
            'transition-duration': '0.2s'
          }
        },
        // Bridge Node Styling (High Betweenness - Pulsing Amber Ring)
        {
          selector: 'node[?is_bridge]',
          style: {
            'border-color': '#f59e0b',
            'border-width': 4,
            'border-opacity': 0.95,
            'shadow-blur': 15,
            'shadow-color': '#f59e0b',
            'shadow-opacity': 0.8
          }
        },
        // Anomalous Node Styling (Crimson Outline)
        {
          selector: 'node[?is_anomaly]',
          style: {
            'border-color': '#f43f5e',
            'border-width': 3,
            'border-style': 'double'
          }
        },
        // Default Edge Style
        {
          selector: 'edge',
          style: {
            'width': 'mapData(weight, 1, 5, 1.5, 4.5)',
            'line-color': '#334155',
            'target-arrow-color': '#475569',
            'target-arrow-shape': 'triangle',
            'curve-style': 'bezier',
            'arrow-scale': 0.85,
            'opacity': 0.65,
            'label': 'data(label)',
            'font-size': '8px',
            'font-mono': true,
            'color': '#94a3b8',
            'text-rotation': 'autorotate',
            'text-background-color': '#020617',
            'text-background-opacity': 0.8,
            'text-background-padding': '1px'
          }
        },
        // Edge: CALLS (Dashed sky)
        {
          selector: 'edge[label = "CALLS"]',
          style: {
            'line-style': 'dashed',
            'line-color': '#0284c7',
            'target-arrow-color': '#0284c7'
          }
        },
        // Edge: TRANSFERRED_MONEY (Solid gold)
        {
          selector: 'edge[label = "TRANSFERRED_MONEY"]',
          style: {
            'line-color': '#f59e0b',
            'target-arrow-color': '#f59e0b'
          }
        },
        // Anomalous Edge (Crimson Warning Line)
        {
          selector: 'edge[?is_anomalous]',
          style: {
            'line-color': '#f43f5e',
            'target-arrow-color': '#f43f5e',
            'width': 4,
            'opacity': 0.95,
            'line-style': 'solid'
          }
        },
        // Dimmed State during Node Selection
        {
          selector: '.dimmed',
          style: {
            'opacity': 0.12
          }
        },
        // Highlighted State during Node Selection
        {
          selector: '.highlighted',
          style: {
            'opacity': 1.0,
            'border-color': '#38bdf8',
            'border-width': 4
          }
        },
        {
          selector: 'edge.highlighted',
          style: {
            'opacity': 1.0,
            'width': 4,
            'line-color': '#38bdf8',
            'target-arrow-color': '#38bdf8'
          }
        }
      ],
      layout: getLayoutConfig(activeLayout)
    });

    // Event: Click Node
    cy.on('tap', 'node', (evt) => {
      const node = evt.target;
      const nodeId = node.id();

      // Highlight 1st-degree neighborhood and dim rest
      cy.elements().removeClass('highlighted dimmed');
      const neighborhood = node.neighborhood().add(node);
      cy.elements().not(neighborhood).addClass('dimmed');
      neighborhood.addClass('highlighted');

      if (onSelectNode) onSelectNode(nodeId);
    });

    // Event: Click Background (Reset Dimming)
    cy.on('tap', (evt) => {
      if (evt.target === cy) {
        cy.elements().removeClass('highlighted dimmed');
        if (onClearSelection) onClearSelection();
      }
    });

    // Event: Hover Tooltip
    cy.on('mouseover', 'node', (evt) => {
      const node = evt.target;
      setHoveredInfo({
        label: node.data('label'),
        type: node.data('type'),
        risk: node.data('risk'),
        betweenness: node.data('betweenness'),
        is_bridge: node.data('is_bridge'),
        is_anomaly: node.data('is_anomaly')
      });
    });

    cy.on('mouseout', 'node', () => {
      setHoveredInfo(null);
    });

    cyRef.current = cy;

    return () => {
      cy.destroy();
    };
  }, [graphData, activeLayout]);

  // Sync selection from outside (e.g. EntityList click)
  useEffect(() => {
    if (!cyRef.current || !selectedNodeId) return;
    const cy = cyRef.current;
    const targetNode = cy.getElementById(selectedNodeId);
    if (targetNode && targetNode.length > 0) {
      cy.elements().removeClass('highlighted dimmed');
      const neighborhood = targetNode.neighborhood().add(targetNode);
      cy.elements().not(neighborhood).addClass('dimmed');
      neighborhood.addClass('highlighted');
      cy.animate({
        center: { eles: targetNode },
        zoom: Math.max(cy.zoom(), 1.2),
        duration: 350
      });
    }
  }, [selectedNodeId]);

  function getLayoutConfig(type) {
    switch (type) {
      case 'concentric':
        return {
          name: 'concentric',
          concentric: (node) => (node.data('is_bridge') ? 10 : node.data('risk')),
          levelWidth: () => 2,
          padding: 30,
          animate: true
        };
      case 'circle':
        return { name: 'circle', padding: 30, animate: true };
      case 'breadthfirst':
        return { name: 'breadthfirst', directed: true, padding: 30, animate: true };
      case 'cose':
      default:
        return {
          name: 'cose',
          idealEdgeLength: 80,
          nodeOverlap: 20,
          refresh: 20,
          fit: true,
          padding: 30,
          randomize: false,
          componentSpacing: 100,
          nodeRepulsion: 400000,
          edgeElasticity: 100,
          nestingFactor: 5,
          gravity: 80,
          numIter: 1000,
          initialTemp: 200,
          coolingFactor: 0.95,
          minTemp: 1.0,
          animate: false
        };
    }
  }

  const handleZoomIn = () => cyRef.current && cyRef.current.zoom(cyRef.current.zoom() * 1.25);
  const handleZoomOut = () => cyRef.current && cyRef.current.zoom(cyRef.current.zoom() * 0.8);
  const handleFit = () => cyRef.current && cyRef.current.fit(null, 30);
  const handleReset = () => {
    if (cyRef.current) {
      cyRef.current.elements().removeClass('highlighted dimmed');
      cyRef.current.layout(getLayoutConfig(activeLayout)).run();
      if (onClearSelection) onClearSelection();
    }
  };

  return (
    <div className="relative h-full w-full bg-slate-950 overflow-hidden flex flex-col">
      {/* Cytoscape Canvas DOM Target */}
      <div ref={containerRef} className="h-full w-full cursor-grab active:cursor-grabbing" />

      {/* Top Controls Overlay */}
      <div className="absolute top-4 left-4 flex items-center space-x-2 bg-slate-900/90 backdrop-blur-md border border-slate-800 p-1 rounded-xl shadow-2xl z-10">
        <button
          onClick={handleZoomIn}
          title="Zoom In"
          className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
        >
          <ZoomIn className="h-4 w-4" />
        </button>
        <button
          onClick={handleZoomOut}
          title="Zoom Out"
          className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
        >
          <ZoomOut className="h-4 w-4" />
        </button>
        <button
          onClick={handleFit}
          title="Fit Network"
          className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
        >
          <Maximize2 className="h-4 w-4" />
        </button>
        <button
          onClick={handleReset}
          title="Reset Layout"
          className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
        >
          <RotateCcw className="h-4 w-4" />
        </button>

        <div className="h-4 w-[1px] bg-slate-800 my-auto" />

        {/* Layout Selector */}
        <select
          value={activeLayout}
          onChange={(e) => setActiveLayout(e.target.value)}
          className="bg-transparent text-[11px] font-mono text-slate-300 font-bold outline-none cursor-pointer pr-1"
        >
          <option value="cose" className="bg-slate-900 text-slate-200">Force CoSE</option>
          <option value="concentric" className="bg-slate-900 text-slate-200">Concentric Ring</option>
          <option value="circle" className="bg-slate-900 text-slate-200">Circular Perimeter</option>
          <option value="breadthfirst" className="bg-slate-900 text-slate-200">Hierarchical Flow</option>
        </select>
      </div>

      {/* Top Right Statistics Badge Overlay */}
      <div className="absolute top-4 right-4 flex items-center space-x-3 bg-slate-900/90 backdrop-blur-md border border-slate-800 px-3 py-1.5 rounded-xl shadow-xl text-xs font-mono z-10">
        <div className="flex items-center space-x-1.5">
          <span className="h-2 w-2 rounded-full bg-sky-400" />
          <span className="text-slate-400">Nodes: <strong className="text-slate-200">{graphData?.node_count || 0}</strong></span>
        </div>
        <div className="flex items-center space-x-1.5">
          <span className="h-2 w-2 rounded-full bg-amber-400" />
          <span className="text-slate-400">Bridges: <strong className="text-amber-400">{graphData?.bridge_count || 0}</strong></span>
        </div>
        <div className="flex items-center space-x-1.5">
          <span className="h-2 w-2 rounded-full bg-rose-400" />
          <span className="text-slate-400">Anomalies: <strong className="text-rose-400">{graphData?.anomaly_count || 0}</strong></span>
        </div>
      </div>

      {/* Bottom Left Legend Overlay */}
      <div className="absolute bottom-4 left-4 bg-slate-900/90 backdrop-blur-md border border-slate-800 p-2.5 rounded-xl shadow-xl z-10 space-y-2">
        <div className="text-[10px] font-mono uppercase tracking-wider font-bold text-slate-400">
          Node & Edge Classifications
        </div>
        {/* Nodes Grid */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="flex items-center space-x-1 text-[11px] text-slate-300">
            <span className="h-2.5 w-2.5 rounded-full bg-sky-500" />
            <span>Person</span>
          </span>
          <span className="flex items-center space-x-1 text-[11px] text-slate-300">
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
            <span>Vehicle</span>
          </span>
          <span className="flex items-center space-x-1 text-[11px] text-slate-300">
            <span className="h-2.5 w-2.5 rounded-full bg-amber-500" />
            <span>Bank Account</span>
          </span>
          <span className="flex items-center space-x-1 text-[11px] text-slate-300">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-500" />
            <span>Location</span>
          </span>
          <span className="flex items-center space-x-1 text-[11px] text-slate-300">
            <span className="h-2.5 w-2.5 rounded-full bg-violet-500" />
            <span>Organization</span>
          </span>
        </div>
        {/* Indicators Row */}
        <div className="flex items-center space-x-3 pt-1 border-t border-slate-800 text-[10px] font-mono">
          <span className="flex items-center space-x-1 text-amber-400">
            <span className="h-2 w-2 rounded-full border-2 border-amber-400 bg-amber-950" />
            <span>Bridge Node (High Betweenness)</span>
          </span>
          <span className="flex items-center space-x-1 text-rose-400">
            <span className="h-0.5 w-3 bg-rose-500" />
            <span>Anomalous Transaction</span>
          </span>
        </div>
      </div>

      {/* Hover Info Tooltip */}
      {hoveredInfo && (
        <div className="absolute bottom-4 right-4 bg-slate-900/95 border border-slate-700 p-3 rounded-xl shadow-2xl z-20 pointer-events-none min-w-[220px]">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-100">{hoveredInfo.label}</span>
            <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-slate-800 text-slate-300">
              {hoveredInfo.type}
            </span>
          </div>
          <div className="mt-2 space-y-1 text-[11px] font-mono">
            <div className="flex justify-between text-slate-400">
              <span>Risk Score:</span>
              <span className={`font-bold ${hoveredInfo.risk >= 70 ? 'text-rose-400' : 'text-amber-400'}`}>
                {hoveredInfo.risk?.toFixed(1)} / 100
              </span>
            </div>
            <div className="flex justify-between text-slate-400">
              <span>Betweenness:</span>
              <span className="text-slate-200">{hoveredInfo.betweenness?.toFixed(4)}</span>
            </div>
            {hoveredInfo.is_bridge && (
              <div className="text-amber-400 font-bold text-[10px] pt-1">
                ★ Syndicate Bridge Courier
              </div>
            )}
            {hoveredInfo.is_anomaly && (
              <div className="text-rose-400 font-bold text-[10px]">
                ⚠ Flagged Machine Learning Anomaly
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
