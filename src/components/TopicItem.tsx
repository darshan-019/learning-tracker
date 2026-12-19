import { memo, useEffect, useState } from 'react';
import { ArrowDown, ArrowUp, ChevronDown, ChevronRight, Pencil, Trash2 } from 'lucide-react';
import type { Topic } from '../types';

interface Props {
  topic: Topic;
  subjectName?: string;
  toolNames: string[];
  onToggle: (id: string) => void;
  onToggleChecklistItem: (topicId: string, itemId: string) => void;
  onEdit: (topic: Topic) => void;
  onDelete: (topic: Topic) => void;
  onNotes: (id: string, notes: string) => void;
  onMoveUp?: (topic: Topic) => void;
  onMoveDown?: (topic: Topic) => void;
  canMoveUp?: boolean;
  canMoveDown?: boolean;
}

function List({ title, items }: { title: string; items: string[] }) {
  if (items.length === 0) return null;
  return (
    <div className="detail-block">
      <h4>{title}</h4>
      <ul>
        {items.map((x, i) => (
          <li key={i}>{x}</li>
        ))}
      </ul>
    </div>
  );
}

function TopicItemBase({
  topic, subjectName, toolNames, onToggle, onToggleChecklistItem, onEdit, onDelete, onNotes, onMoveUp, onMoveDown, canMoveUp, canMoveDown,
}: Props) {
  const [open, setOpen] = useState(false);
  const [notes, setNotes] = useState(topic.notes);
  useEffect(() => {
    setNotes(topic.notes);
  }, [topic.notes]);

  return (
    <div className={`topic${topic.completed ? ' topic-done' : ''}`}>
      <div className="topic-row">
        <input
          type="checkbox"
          className="topic-check"
          checked={topic.completed}
          onChange={() => onToggle(topic.id)}
          aria-label={topic.completed ? `Mark "${topic.title}" as pending` : `Mark "${topic.title}" as completed`}
        />
        <button className="topic-main" onClick={() => setOpen((o) => !o)} aria-expanded={open}>
          {open ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
          <span className="topic-title">{topic.title}</span>
        </button>
        <div className="topic-meta">
          {subjectName && <span className="badge badge-gray">{subjectName}</span>}
          {topic.module && !subjectName && <span className="badge badge-gray">{topic.module}</span>}
          {topic.day && <span className="badge badge-outline">Day {topic.day}</span>}
          {topic.checklistItems.length > 0 && (
            <span className="muted small">
              {topic.checklistItems.filter((item) => item.completed).length}/{topic.checklistItems.length} steps
            </span>
          )}
          <span className="muted small">{topic.estimatedHours}h</span>
        </div>
        <div className="row-actions">
          {onMoveUp && (
            <button className="icon-btn" disabled={!canMoveUp} onClick={() => onMoveUp(topic)} aria-label="Move up" title="Move up">
              <ArrowUp size={15} />
            </button>
          )}
          {onMoveDown && (
            <button className="icon-btn" disabled={!canMoveDown} onClick={() => onMoveDown(topic)} aria-label="Move down" title="Move down">
              <ArrowDown size={15} />
            </button>
          )}
          <button className="icon-btn" onClick={() => onEdit(topic)} aria-label="Edit topic" title="Edit">
            <Pencil size={15} />
          </button>
          <button className="icon-btn icon-danger" onClick={() => onDelete(topic)} aria-label="Delete topic" title="Delete">
            <Trash2 size={15} />
          </button>
        </div>
      </div>

      {open && (
        <div className="topic-detail">
          {topic.description && <p>{topic.description}</p>}
          <div className="detail-meta muted small">
            {topic.module && <span>Module: {topic.module}</span>}
            {topic.week && <span>Week {topic.week}</span>}
            {topic.completedAt && <span>Completed {topic.completedAt}</span>}
          </div>
          {topic.checklistItems.length > 0 && topic.subjectId !== 'dsa-cpp' && (
            <div className="detail-block">
              <h4>Project checklist</h4>
              <ul className="checklist-list">
                {topic.checklistItems.map((item) => (
                  <li key={item.id}>
                    <label className="checklist-item">
                      <input
                        type="checkbox"
                        checked={item.completed}
                        onChange={() => onToggleChecklistItem(topic.id, item.id)}
                        aria-label={`${item.completed ? 'Mark' : 'Complete'} "${item.title}" for ${topic.title}`}
                      />
                      <span className={item.completed ? 'checklist-done' : ''}>{item.title}</span>
                    </label>
                  </li>
                ))}
              </ul>
            </div>
          )}
          <div className="detail-grid">
            <List title="Learning objectives" items={topic.objectives} />
            {topic.subjectId === 'dsa-cpp' && topic.checklistItems.length > 0 ? (
              <div className="detail-block">
                <h4>Subtopics</h4>
                <ul className="checklist-list">
                  {topic.checklistItems.map((item) => (
                    <li key={item.id}>
                      <label className="checklist-item">
                        <input
                          type="checkbox"
                          checked={item.completed}
                          onChange={() => onToggleChecklistItem(topic.id, item.id)}
                          aria-label={`${item.completed ? 'Mark' : 'Complete'} subtopic "${item.title}" for ${topic.title}`}
                        />
                        <span className={item.completed ? 'checklist-done' : ''}>{item.title}</span>
                      </label>
                    </li>
                  ))}
                </ul>
              </div>
            ) : (
              <List title="Subtopics" items={topic.subtopics} />
            )}
            <List title="Practical exercises" items={topic.exercises} />
            <List title="Coding assignments" items={topic.assignments} />
            <List title="Projects / tasks" items={topic.projects} />
          </div>
          {toolNames.length > 0 && (
            <div className="detail-block">
              <h4>Tools and technologies</h4>
              <div className="chip-row">
                {toolNames.map((n) => (
                  <span key={n} className="chip chip-static">
                    {n}
                  </span>
                ))}
              </div>
            </div>
          )}
          <div className="detail-block">
            <h4>Personal notes</h4>
            <textarea
              className="input"
              rows={3}
              value={notes}
              placeholder="Write what you understood, links, doubts…"
              onChange={(e) => setNotes(e.target.value)}
              onBlur={() => notes !== topic.notes && onNotes(topic.id, notes)}
            />
          </div>
        </div>
      )}
    </div>
  );
}

export const TopicItem = memo(TopicItemBase);
