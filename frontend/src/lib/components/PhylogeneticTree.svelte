<script lang="ts">
  import { onMount, onDestroy, createEventDispatcher } from 'svelte';
  import * as d3 from 'd3';
  import type { PhylogeneticNode } from '@shared/types';

  export let nodes: PhylogeneticNode[] = [];
  export let width: number = 800;
  export let height: number = 600;

  const dispatch = createEventDispatcher();

  let svgElement: SVGSVGElement;
  let tooltip: HTMLDivElement;
  let zoom: d3.ZoomBehavior<SVGSVGElement, unknown>;
  let g: d3.Selection<SVGGElement, unknown, null, undefined>;

  interface TreeNode {
    id: string;
    name: string;
    children?: TreeNode[];
    data: PhylogeneticNode;
  }

  function buildHierarchy(nodes: PhylogeneticNode[]): TreeNode | null {
    if (nodes.length === 0) return null;

    const nodeMap = new Map<string, TreeNode>();
    
    // Create all nodes
    for (const node of nodes) {
      nodeMap.set(node.id, {
        id: node.id,
        name: `v${node.metadata?.generation || 0}`,
        data: node
      });
    }

    // Build parent-child relationships
    let root: TreeNode | null = null;
    for (const node of nodes) {
      const treeNode = nodeMap.get(node.id)!;
      
      if (node.parentId && nodeMap.has(node.parentId)) {
        const parent = nodeMap.get(node.parentId)!;
        if (!parent.children) parent.children = [];
        parent.children.push(treeNode);
      } else if (!node.parentId) {
        root = treeNode;
      }
    }

    // If no root found, use first node as root
    if (!root && nodes.length > 0) {
      root = nodeMap.get(nodes[0].id)!;
    }

    return root;
  }

  function renderTree() {
    if (!svgElement || nodes.length === 0) return;

    // Clear existing
    d3.select(svgElement).selectAll('*').remove();

    const rootData = buildHierarchy(nodes);
    if (!rootData) return;

    // Create hierarchy
    const hierarchy = d3.hierarchy(rootData);
    
    // Create tree layout
    const treeLayout = d3.tree<TreeNode>()
      .size([height - 80, width - 200]);

    const treeData = treeLayout(hierarchy);

    // Create SVG with zoom
    const svg = d3.select(svgElement)
      .attr('viewBox', [0, 0, width, height]);

    // Add zoom behavior
    zoom = d3.zoom<SVGSVGElement, unknown>()
      .scaleExtent([0.1, 4])
      .on('zoom', (event) => {
        g.attr('transform', event.transform);
      });

    svg.call(zoom);

    g = svg.append('g')
      .attr('transform', 'translate(40, 40)');

    // Draw links
    g.selectAll('.link')
      .data(treeData.links())
      .join('path')
      .attr('class', 'link')
      .attr('fill', 'none')
      .attr('stroke', '#475569')
      .attr('stroke-width', 2)
      .attr('d', d3.linkHorizontal()
        .x(d => (d as any).y)
        .y(d => (d as any).x)
      );

    // Draw nodes
    const nodeGroups = g.selectAll('.node')
      .data(treeData.descendants())
      .join('g')
      .attr('class', 'node')
      .attr('transform', d => `translate(${d.y}, ${d.x})`)
      .style('cursor', 'pointer')
      .on('click', (event, d) => {
        dispatch('nodeClick', d.data.data);
      })
      .on('mouseover', (event, d) => {
        showTooltip(event, d.data.data);
      })
      .on('mouseout', hideTooltip);

    // Node circles
    nodeGroups.append('circle')
      .attr('r', d => 6 + (d.data.data.fitnessScore?.overall || 0.5) * 6)
      .attr('fill', d => {
        const fitness = d.data.data.fitnessScore?.overall || 0.5;
        if (fitness >= 0.8) return '#22c55e';
        if (fitness >= 0.6) return '#3b82f6';
        return '#64748b';
      })
      .attr('stroke', '#1e293b')
      .attr('stroke-width', 2);

    // Node labels
    nodeGroups.append('text')
      .attr('dy', '0.31em')
      .attr('x', d => d.children ? -12 : 12)
      .attr('text-anchor', d => d.children ? 'end' : 'start')
      .text(d => d.data.name)
      .attr('fill', '#e2e8f0')
      .attr('font-size', '12px');

    // Fitness indicators
    nodeGroups.append('title')
      .text(d => `Fitness: ${((d.data.data.fitnessScore?.overall || 0) * 100).toFixed(1)}%`);
  }

  function showTooltip(event: MouseEvent, node: PhylogeneticNode) {
    if (!tooltip) return;
    
    const fitness = node.fitnessScore?.overall || 0;
    
    tooltip.style.display = 'block';
    tooltip.style.left = `${event.pageX + 10}px`;
    tooltip.style.top = `${event.pageY + 10}px`;
    tooltip.innerHTML = `
      <div class="font-semibold text-white mb-2">Node ${node.id.slice(0, 8)}</div>
      <div class="text-sm text-slate-300 space-y-1">
        <div>Depth: ${node.depth}</div>
        <div>Fitness: ${(fitness * 100).toFixed(1)}%</div>
        <div>Branch Length: ${node.branchLength.toFixed(3)}</div>
        <div>Mutation Rate: ${(node.metadata?.mutationRate * 100 || 0).toFixed(1)}%</div>
      </div>
    `;
  }

  function hideTooltip() {
    if (tooltip) tooltip.style.display = 'none';
  }

  function resetZoom() {
    if (svgElement && zoom) {
      d3.select(svgElement).transition().duration(750).call(
        zoom.transform,
        d3.zoomIdentity
      );
    }
  }

  onMount(() => {
    renderTree();
  });

  $: if (nodes.length > 0) {
    renderTree();
  }

  onDestroy(() => {
    // Cleanup
  });
</script>

<div class="relative">
  <div class="absolute top-2 right-2 z-10 flex gap-2">
    <button 
      on:click={resetZoom}
      class="btn btn-ghost text-sm py-1 px-3"
      title="Reset View"
    >
      Reset View
    </button>
  </div>
  
  <svg 
    bind:this={svgElement}
    class="w-full h-full bg-slate-900/50 rounded-lg"
    style="min-height: {height}px"
  />
  
  <div 
    bind:this={tooltip}
    class="hidden absolute z-50 p-3 bg-slate-800 border border-slate-700 rounded-lg shadow-xl pointer-events-none"
  />
</div>

<style>
  .node:hover circle {
    stroke: #22c55e;
    stroke-width: 3;
  }
</style>
