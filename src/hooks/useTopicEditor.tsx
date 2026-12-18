import { useCallback, useMemo, useState, type ReactNode } from 'react';
import type { Topic, TopicInput } from '../types';
import { Modal } from '../components/Modal';
import { TopicForm } from '../components/TopicForm';
import { useConfirm } from '../components/ConfirmProvider';
import { useStore } from './useStore';

type EditorState = { mode: 'add'; defaults?: Partial<TopicInput> } | { mode: 'edit'; topic: Topic } | null;

/** Shared add / edit / delete flow for topics (used by the subject page and the roadmap page). */
export function useTopicEditor(): {
  openAdd: (defaults?: Partial<TopicInput>) => void;
  openEdit: (topic: Topic) => void;
  requestDelete: (topic: Topic) => void;
  modal: ReactNode;
  toolNameById: Map<string, string>;
} {
  const { data, addTopic, updateTopic, deleteTopic } = useStore();
  const confirm = useConfirm();
  const [state, setState] = useState<EditorState>(null);

  const openAdd = useCallback((defaults?: Partial<TopicInput>) => setState({ mode: 'add', defaults }), []);
  const openEdit = useCallback((topic: Topic) => setState({ mode: 'edit', topic }), []);
  const close = useCallback(() => setState(null), []);

  const requestDelete = useCallback(
    async (topic: Topic) => {
      const ok = await confirm({
        title: 'Delete topic?',
        message: `"${topic.title}" and its notes will be permanently deleted.`,
      });
      if (ok) deleteTopic(topic.id);
    },
    [confirm, deleteTopic],
  );

  const toolNameById = useMemo(() => new Map(data.tools.map((t) => [t.id, t.name])), [data.tools]);

  const modulesFor = useCallback(
    (subjectId: string) => [...new Set(data.topics.filter((t) => t.subjectId === subjectId && t.module).map((t) => t.module))],
    [data.topics],
  );

  const modal: ReactNode = state && (
    <Modal title={state.mode === 'add' ? 'Add topic' : 'Edit topic'} onClose={close} wide>
      <TopicForm
        initial={state.mode === 'edit' ? state.topic : undefined}
        defaults={state.mode === 'add' ? state.defaults : undefined}
        subjects={data.subjects}
        tools={data.tools}
        modules={modulesFor}
        onCancel={close}
        onSave={(input) => {
          if (state.mode === 'edit') updateTopic(state.topic.id, input);
          else addTopic(input);
          close();
        }}
      />
    </Modal>
  );

  return { openAdd, openEdit, requestDelete, modal, toolNameById };
}
