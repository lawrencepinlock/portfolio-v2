"use client";

import { useState } from "react";
import { ArrowDown, ArrowRight, CheckCircle2, Info } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { cn } from "@/lib/utils";

/**
 * Focused interactive explorer for conceptual, anonymized backend workflows.
 * Visitors can switch workflows and click any stage to inspect its role,
 * protocol boundary, and design notes.
 */
export function ArchitectureExplorer({ workflows = [] }) {
  const [selectedWorkflowId, setSelectedWorkflowId] = useState(
    workflows[0]?.id ?? ""
  );
  const [selectedNodeId, setSelectedNodeId] = useState(
    workflows[0]?.nodes[0]?.id ?? ""
  );
  const [contractFormat, setContractFormat] = useState("rest");

  if (workflows.length === 0) {
    return null;
  }

  const activeWorkflow =
    workflows.find((wf) => wf.id === selectedWorkflowId) ?? workflows[0];
  const activeNode =
    activeWorkflow.nodes.find((node) => node.id === selectedNodeId) ??
    activeWorkflow.nodes[0];

  const handleSelectWorkflow = (workflow) => {
    setSelectedWorkflowId(workflow.id);
    setSelectedNodeId(workflow.nodes[0]?.id ?? "");
  };

  return (
    <div className="space-y-6">
      {/* Workflow switcher tabs */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div
          role="tablist"
          aria-label="Conceptual backend workflows"
          className="inline-flex flex-wrap gap-2 rounded-lg border border-line bg-surface p-1"
        >
          {workflows.map((workflow) => {
            const isSelected = workflow.id === activeWorkflow.id;
            return (
              <button
                key={workflow.id}
                type="button"
                role="tab"
                id={`tab-${workflow.id}`}
                aria-selected={isSelected}
                aria-controls={`panel-${workflow.id}`}
                onClick={() => handleSelectWorkflow(workflow)}
                className={cn(
                  "cursor-pointer rounded-md px-3.5 py-2 font-mono text-xs font-medium transition-colors",
                  isSelected
                    ? "bg-accent-soft text-accent-cyan ring-1 ring-accent-border"
                    : "text-fg-secondary hover:bg-white/5 hover:text-fg"
                )}
              >
                {workflow.label}
              </button>
            );
          })}
        </div>

        <p className="inline-flex items-center gap-1.5 font-mono text-xs text-fg-muted">
          <Info className="h-3.5 w-3.5 shrink-0 text-accent-cyan" aria-hidden="true" />
          <span>{activeWorkflow.disclaimer}</span>
        </p>
      </div>

      {/* Active workflow panel */}
      <div
        role="tabpanel"
        id={`panel-${activeWorkflow.id}`}
        aria-labelledby={`tab-${activeWorkflow.id}`}
        className="space-y-6"
      >
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-[68ch] text-sm leading-relaxed text-fg-secondary">
            {activeWorkflow.description}
          </p>
          <Badge variant="api" className="w-fit shrink-0">
            {activeWorkflow.protocolSummary}
          </Badge>
        </div>

        {/* Clickable pipeline nodes */}
        <div className="grid gap-3 lg:grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr] lg:items-stretch">
          {activeWorkflow.nodes.map((node, idx) => {
            const isSelected = node.id === activeNode.id;
            const isLast = idx === activeWorkflow.nodes.length - 1;

            return (
              <div key={node.id} className="contents">
                <button
                  type="button"
                  onClick={() => setSelectedNodeId(node.id)}
                  aria-pressed={isSelected}
                  className={cn(
                    "flex cursor-pointer flex-col justify-between gap-3 rounded-xl border p-4 text-left transition-colors duration-150",
                    isSelected
                      ? "border-accent-border bg-accent-soft/80 text-fg"
                      : "border-line bg-surface text-fg-secondary hover:border-line-strong hover:bg-surface-elevated/70"
                  )}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] text-fg-muted">
                      0{idx + 1}
                    </span>
                    <Badge
                      variant={isSelected ? "backend" : "default"}
                      className="text-[10px]"
                    >
                      {node.protocol}
                    </Badge>
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-fg">{node.title}</h3>
                    <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-fg-secondary">
                      {node.role}
                    </p>
                  </div>
                </button>

                {!isLast && (
                  <div
                    aria-hidden="true"
                    className="flex items-center justify-center text-fg-muted"
                  >
                    <ArrowRight className="hidden h-4 w-4 lg:block" />
                    <ArrowDown className="h-4 w-4 lg:hidden" />
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Selected node inspector */}
        <Card
          variant="terminal"
          title={`inspector://${activeWorkflow.id}/${activeNode.id}`}
          headerRight={
            <span className="font-mono text-[11px] text-accent-cyan">
              {activeNode.protocol}
            </span>
          }
        >
          <div className="grid gap-5 p-5 sm:p-6 md:grid-cols-12">
            <div className="space-y-1.5 md:col-span-5">
              <p className="font-mono text-[11px] tracking-wider text-fg-muted uppercase">
                Selected Stage
              </p>
              <h4 className="text-base font-semibold text-fg">
                {activeNode.title}
              </h4>
              <p className="text-sm leading-relaxed text-fg-secondary">
                {activeNode.role}
              </p>
            </div>

            <div className="space-y-2.5 md:col-span-7 md:border-l md:border-line md:pl-6">
              <p className="font-mono text-[11px] tracking-wider text-fg-muted uppercase">
                Design Notes
              </p>
              <ul className="space-y-2">
                {activeNode.notes.map((note) => (
                  <li
                    key={note}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-fg-secondary"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-status-ok"
                      aria-hidden="true"
                    />
                    <span>{note}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {activeWorkflow.contracts && (
            <div className="border-t border-line bg-canvas/50 p-5 sm:p-6">
              <div className="mb-3 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-[11px] tracking-wider text-fg-muted uppercase">
                    Conceptual Contract Preview
                  </span>
                  <span className="font-mono text-xs text-accent-cyan">
                    {activeWorkflow.contracts[contractFormat]?.label}
                  </span>
                </div>

                <div
                  role="group"
                  aria-label="Contract format"
                  className="inline-flex w-fit rounded-md border border-line bg-surface p-0.5"
                >
                  {[
                    { id: "rest", label: "REST JSON" },
                    { id: "grpc", label: "Protobuf / gRPC" },
                  ].map((option) => {
                    const isSelected = contractFormat === option.id;
                    return (
                      <button
                        key={option.id}
                        type="button"
                        aria-pressed={isSelected}
                        onClick={() => setContractFormat(option.id)}
                        className={cn(
                          "cursor-pointer rounded px-2.5 py-1 font-mono text-[11px] transition-colors",
                          isSelected
                            ? "bg-accent-soft text-accent-cyan"
                            : "text-fg-muted hover:text-fg"
                        )}
                      >
                        {option.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <pre className="overflow-x-auto rounded-lg border border-line bg-surface p-4 font-mono text-xs leading-relaxed text-fg-secondary">
                <code>{activeWorkflow.contracts[contractFormat]?.snippet}</code>
              </pre>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}
