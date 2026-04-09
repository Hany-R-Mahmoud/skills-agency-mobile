import { useState, type CSSProperties } from "react";
import { accentColors, departments, findDepartment, productMeta, searchAgents } from "@/shared/data";
import type { Agent } from "@/shared/types";

export function App() {
  const [query, setQuery] = useState("");
  const [department, setDepartment] = useState<string>("all");
  const filteredAgents = searchAgents(query, department);
  const [selectedAgentId, setSelectedAgentId] = useState<string>(filteredAgents[0]?.id ?? "");

  const selectedAgent: Agent | undefined =
    filteredAgents.find((agent) => agent.id === selectedAgentId) ?? filteredAgents[0];

  const selectedDepartment = selectedAgent ? findDepartment(selectedAgent.department) : undefined;
  const accent = selectedDepartment ? accentColors[selectedDepartment.accent] : "#00D4FF";

  return (
    <div className="shell">
      <header className="topbar">
        <div>
          <p className="eyebrow">Menubar Console</p>
          <h1>{productMeta.product}</h1>
        </div>
        <div className="status-pill">
          <span className="status-dot" />
          {productMeta.totalAgents} agents
        </div>
      </header>

      <section className="filters">
        <label className="field">
          <span>Search</span>
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Agent, codename, or skill"
          />
        </label>
        <label className="field">
          <span>Department</span>
          <select
            value={department}
            onChange={(event) => {
              setDepartment(event.target.value);
              setSelectedAgentId("");
            }}
          >
            <option value="all">All departments</option>
            {departments.map((item) => (
              <option key={item.slug} value={item.slug}>
                {item.name}
              </option>
            ))}
          </select>
        </label>
      </section>

      <main className="content">
        <aside className="list-panel">
          {filteredAgents.map((agent) => {
            const itemDepartment = findDepartment(agent.department);
            const itemAccent = itemDepartment ? accentColors[itemDepartment.accent] : "#00D4FF";

            return (
              <button
                key={agent.id}
                className={`agent-row ${selectedAgent?.id === agent.id ? "active" : ""}`}
                onClick={() => setSelectedAgentId(agent.id)}
                style={{ "--agent-accent": itemAccent } as CSSProperties}
              >
                <img src={agent.portraitUrl} alt="" />
                <div>
                  <strong>{agent.name}</strong>
                  <span>{agent.role}</span>
                </div>
              </button>
            );
          })}
          {filteredAgents.length === 0 ? <p className="empty-state">No agents match this filter.</p> : null}
        </aside>

        <section className="detail-panel" style={{ "--detail-accent": accent } as CSSProperties}>
          {selectedAgent ? (
            <>
              <div className="hero-card">
                <img
                  src={selectedAgent.portraitUrl}
                  alt={`${selectedAgent.name} portrait`}
                  className="hero-image"
                />
                <div className="hero-copy">
                  <p className="eyebrow">{selectedAgent.codename}</p>
                  <h2>{selectedAgent.name}</h2>
                  <p className="role">{selectedAgent.role}</p>
                  <p className="voice-line">"{selectedAgent.voiceLine}"</p>
                </div>
              </div>

              <div className="card">
                <h3>About</h3>
                <p>{selectedAgent.about}</p>
              </div>

              <div className="card">
                <h3>Best Used When</h3>
                <ul>
                  {selectedAgent.bestUsedWhen.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>

              <div className="card">
                <h3>Invocation Library</h3>
                <div className="invocation-list">
                  {selectedAgent.invocations.map((invocation) => (
                    <button
                      key={invocation.label}
                      className="invocation"
                      onClick={() => {
                        window.agencyDesktop.copyText(invocation.command);
                      }}
                    >
                      <span>{invocation.label}</span>
                      <code>{invocation.command}</code>
                    </button>
                  ))}
                </div>
              </div>

              <div className="actions">
                <button
                  className="primary"
                  onClick={() => {
                    void window.agencyDesktop.openExternal(selectedAgent.downloadUrl);
                  }}
                >
                  Open Download
                </button>
                <button
                  className="secondary"
                  onClick={() => {
                    window.agencyDesktop.copyText(
                      selectedAgent.invocations[0]?.command ?? selectedAgent.name,
                    );
                  }}
                >
                  Copy Prompt
                </button>
              </div>
            </>
          ) : (
            <div className="empty-detail">Select an agent to view details.</div>
          )}
        </section>
      </main>
    </div>
  );
}
