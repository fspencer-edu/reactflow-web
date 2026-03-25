import React, { useCallback, useMemo, useState } from 'react';
import {
  ReactFlow,
  MiniMap,
  Controls,
  Background,
  addEdge,
  useNodesState,
  useEdgesState,
  Panel,
  Handle,
  Position,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { Lightbulb, Plus, RotateCcw, Sparkles, Trash2 } from 'lucide-react';

function LessonNode({ data }) {
  return (
    <div
      style={{
        minWidth: 180,
        border: '1px solid #d1d5db',
        borderRadius: 16,
        background: 'white',
        padding: 12,
        boxShadow: '0 1px 3px rgba(0,0,0,0.08)',
      }}
    >
      <Handle type="target" position={Position.Top} />
      <div style={{ fontSize: 12, color: '#64748b', textTransform: 'uppercase' }}>
        {data.category || 'Concept'}
      </div>
      <div style={{ marginTop: 4, fontSize: 14, fontWeight: 600 }}>{data.label}</div>
      <div style={{ marginTop: 8, fontSize: 12, color: '#475569', lineHeight: 1.5 }}>
        {data.description}
      </div>
      <Handle type="source" position={Position.Bottom} />
    </div>
  );
}

const nodeTypes = { lesson: LessonNode };

const starterNodes = [
  {
    id: '1',
    type: 'lesson',
    position: { x: 60, y: 80 },
    data: {
      label: 'Node',
      category: 'Core',
      description: 'A box in the graph. Drag me around to learn positioning.',
    },
  },
  {
    id: '2',
    type: 'lesson',
    position: { x: 360, y: 80 },
    data: {
      label: 'Edge',
      category: 'Core',
      description: 'Connect nodes by dragging from one handle to another.',
    },
  },
  {
    id: '3',
    type: 'lesson',
    position: { x: 210, y: 260 },
    data: {
      label: 'Viewport',
      category: 'Core',
      description: 'Pan and zoom the canvas with your mouse or trackpad.',
    },
  },
];

const starterEdges = [
  { id: 'e1-2', source: '1', target: '2', animated: true },
  { id: 'e2-3', source: '2', target: '3' },
];

const lessonCards = [
  {
    title: 'Drag nodes',
    text: 'Click and drag any node. Watch how React Flow keeps track of each node position.',
  },
  {
    title: 'Create connections',
    text: 'Drag from a source handle to a target handle to build a new edge.',
  },
  {
    title: 'Use controls',
    text: 'Zoom, fit view, and explore the mini map to understand the viewport tools.',
  },
  {
    title: 'Edit graph state',
    text: 'Add, reset, and remove nodes to see how nodes and edges are just React state.',
  },
];

const boxStyle = {
  background: 'white',
  border: '1px solid #e5e7eb',
  borderRadius: 18,
  boxShadow: '0 1px 3px rgba(0,0,0,0.08)',
};

const buttonStyle = {
  padding: '10px 14px',
  borderRadius: 12,
  border: '1px solid #d1d5db',
  background: 'white',
  cursor: 'pointer',
  display: 'inline-flex',
  alignItems: 'center',
  gap: 8,
};

const primaryButtonStyle = {
  ...buttonStyle,
  background: '#111827',
  color: 'white',
  border: '1px solid #111827',
};

const inputStyle = {
  width: '100%',
  padding: '10px 12px',
  borderRadius: 12,
  border: '1px solid #d1d5db',
  outline: 'none',
};

const badgeStyle = {
  display: 'inline-block',
  padding: '4px 10px',
  borderRadius: 999,
  background: '#f1f5f9',
  fontSize: 12,
};

export default function App() {
  const [nodes, setNodes, onNodesChange] = useNodesState(starterNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(starterEdges);
  const [label, setLabel] = useState('New idea');
  const [selectedNodeId, setSelectedNodeId] = useState(null);
  const [step, setStep] = useState(0);

  const onConnect = useCallback(
    (params) => setEdges((eds) => addEdge({ ...params, animated: true }, eds)),
    [setEdges]
  );

  const addNode = useCallback(() => {
    const id = String(Date.now());
    const count = nodes.length;

    const newNode = {
      id,
      type: 'lesson',
      position: { x: 80 + (count % 3) * 220, y: 420 + Math.floor(count / 3) * 120 },
      data: {
        label: label.trim() || `Node ${count + 1}`,
        category: 'Practice',
        description: 'You created this node. Try connecting it to another one.',
      },
    };

    setNodes((nds) => [...nds, newNode]);
    setLabel('');
  }, [label, nodes.length, setNodes]);

  const resetFlow = useCallback(() => {
    setNodes(starterNodes);
    setEdges(starterEdges);
    setSelectedNodeId(null);
    setStep(0);
  }, [setNodes, setEdges]);

  const deleteSelected = useCallback(() => {
    if (!selectedNodeId) return;
    setNodes((nds) => nds.filter((node) => node.id !== selectedNodeId));
    setEdges((eds) =>
      eds.filter((edge) => edge.source !== selectedNodeId && edge.target !== selectedNodeId)
    );
    setSelectedNodeId(null);
  }, [selectedNodeId, setNodes, setEdges]);

  const randomizeLayout = useCallback(() => {
    setNodes((nds) =>
      nds.map((node, index) => ({
        ...node,
        position: {
          x: 50 + ((index * 173) % 620),
          y: 60 + ((index * 127) % 420),
        },
      }))
    );
  }, [setNodes]);

  const selectedNode = useMemo(
    () => nodes.find((node) => node.id === selectedNodeId) || null,
    [nodes, selectedNodeId]
  );

  return (
    <div style={{ height: '100vh', width: '100%', background: '#f8fafc', padding: 16 }}>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '320px 1fr',
          gap: 16,
          height: '100%',
        }}
      >
        <div style={{ ...boxStyle, padding: 24, overflow: 'auto' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
            <Sparkles size={18} />
            <h2 style={{ margin: 0, fontSize: 20 }}>Learn React Flow</h2>
          </div>

          <p style={{ fontSize: 14, color: '#475569', lineHeight: 1.6 }}>
            This mini app helps you practice the main ideas in React Flow: nodes, edges,
            handles, viewport controls, and graph state.
          </p>

          <div style={{ border: '1px solid #e5e7eb', borderRadius: 16, padding: 14, marginTop: 16 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 14, fontWeight: 600 }}>
              <Lightbulb size={16} />
              Try this step
            </div>
            <div style={{ marginTop: 8, fontSize: 14, fontWeight: 600 }}>{lessonCards[step].title}</div>
            <div style={{ marginTop: 6, fontSize: 12, color: '#475569', lineHeight: 1.6 }}>
              {lessonCards[step].text}
            </div>

            <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
              <button style={buttonStyle} onClick={() => setStep((s) => (s - 1 + lessonCards.length) % lessonCards.length)}>
                Previous
              </button>
              <button style={primaryButtonStyle} onClick={() => setStep((s) => (s + 1) % lessonCards.length)}>
                Next
              </button>
            </div>
          </div>

          <div style={{ marginTop: 16 }}>
            <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 8 }}>Add a practice node</div>
            <input
              style={inputStyle}
              value={label}
              onChange={(e) => setLabel(e.target.value)}
              placeholder="Enter a node label"
            />
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginTop: 10 }}>
              <button style={primaryButtonStyle} onClick={addNode}>
                <Plus size={16} />
                Add Node
              </button>
              <button style={buttonStyle} onClick={randomizeLayout}>
                Shuffle Layout
              </button>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginTop: 12 }}>
            <button style={buttonStyle} onClick={resetFlow}>
              <RotateCcw size={16} />
              Reset
            </button>
            <button style={buttonStyle} onClick={deleteSelected} disabled={!selectedNodeId}>
              <Trash2 size={16} />
              Delete Selected
            </button>
          </div>

          <div style={{ border: '1px solid #e5e7eb', borderRadius: 16, padding: 14, marginTop: 16 }}>
            <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 8 }}>What you’re editing</div>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              <span style={badgeStyle}>Nodes: {nodes.length}</span>
              <span style={badgeStyle}>Edges: {edges.length}</span>
            </div>

            {selectedNode ? (
              <div style={{ marginTop: 12, background: '#f8fafc', borderRadius: 12, padding: 12, fontSize: 12, lineHeight: 1.7 }}>
                <div><strong>Label:</strong> {selectedNode.data.label}</div>
                <div><strong>Category:</strong> {selectedNode.data.category}</div>
                <div>
                  <strong>Position:</strong> {Math.round(selectedNode.position.x)}, {Math.round(selectedNode.position.y)}
                </div>
              </div>
            ) : (
              <div style={{ marginTop: 12, fontSize: 12, color: '#64748b' }}>No node selected yet.</div>
            )}
          </div>
        </div>

        <div style={{ ...boxStyle, overflow: 'hidden' }}>
          <div style={{ width: '100%', height: '100%' }}>
            <ReactFlow
              nodes={nodes}
              edges={edges}
              nodeTypes={nodeTypes}
              onNodesChange={onNodesChange}
              onEdgesChange={onEdgesChange}
              onConnect={onConnect}
              onPaneClick={() => setSelectedNodeId(null)}
              onNodeClick={(_, node) => setSelectedNodeId(node.id)}
              fitView
            >
              <MiniMap />
              <Controls />
              <Background />
              <Panel position="top-right">
                <div
                  style={{
                    background: 'rgba(255,255,255,0.92)',
                    padding: '10px 12px',
                    borderRadius: 14,
                    border: '1px solid #e5e7eb',
                    fontSize: 12,
                  }}
                >
                  Tip: drag from one handle to another to create an edge.
                </div>
              </Panel>
            </ReactFlow>
          </div>
        </div>
      </div>
    </div>
  );
}