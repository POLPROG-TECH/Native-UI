import { Banner, Button, Heading, VStack } from '@polprog/native-ui';
import { SUBMIT_RESULT, useForm } from '@polprog/native-ui/forms';
import { useState } from 'react';
import { ConfirmDialog } from '../shared/ConfirmDialog';
import { useAndroidBack } from '../shared/useAndroidBack';
import { toDraft, toExpense, validateDraft, type Expense, type ExpenseDraft } from './expense';
import { ExpenseFields } from './ExpenseFields';

export interface ExpenseEditorProps {
  expense: Expense | null;
  id: string;
  onSave: (expense: Expense) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
  onClose: () => void;
}

const QUESTION = { discard: 'discard', delete: 'delete' } as const;

type Question = (typeof QUESTION)[keyof typeof QUESTION];

const FAILED = { formError: 'The server did not answer. Your changes are still here, try again.' };

function useExpenseForm({ expense, id, onSave }: ExpenseEditorProps) {
  return useForm<ExpenseDraft>({
    identity: id,
    initialValues: toDraft(expense),
    validate: validateDraft,
    onSubmit: async (draft) => {
      const next = toExpense(id, draft);

      if (next) {
        await onSave(next);
      }
    },
    onSubmitError: () => FAILED,
  });
}

function useDeletion({ id, onDelete, onClose }: ExpenseEditorProps) {
  const [isDeleting, setIsDeleting] = useState(false);
  const [hasFailed, setHasFailed] = useState(false);

  const run = async () => {
    setIsDeleting(true);
    setHasFailed(false);

    try {
      await onDelete(id);
      onClose();
    } catch {
      setIsDeleting(false);
      setHasFailed(true);
    }
  };

  return { isDeleting, hasFailed, run };
}

export function ExpenseEditor(props: ExpenseEditorProps) {
  const { expense, onClose } = props;
  const form = useExpenseForm(props);
  const deletion = useDeletion(props);
  const [question, setQuestion] = useState<Question | null>(null);
  const isBusy = form.isSubmitting || deletion.isDeleting;
  const problem = form.formError ?? (deletion.hasFailed ? 'Deleting failed, try again.' : null);

  const leave = () => {
    if (form.isDirty) {
      setQuestion(QUESTION.discard);
    } else {
      onClose();
    }
  };

  const save = async () => {
    const result = await form.submit();

    if (result === SUBMIT_RESULT.submitted) {
      onClose();
    }
  };

  useAndroidBack(leave);

  return (
    <VStack gap="sm">
      <Heading level={2}>{expense ? 'Edit expense' : 'New expense'}</Heading>
      <ExpenseFields form={form} />
      {problem && <Banner variant="error" message={problem} testID="save-error" />}
      <Button
        title="Save"
        loading={form.isSubmitting}
        disabled={isBusy}
        onPress={save}
        testID="expense-save"
      />
      <Button title="Cancel" variant="ghost" disabled={isBusy} onPress={leave} />
      {expense && (
        <Button
          title="Delete expense"
          variant="danger"
          loading={deletion.isDeleting}
          disabled={isBusy}
          onPress={() => setQuestion(QUESTION.delete)}
        />
      )}
      <ConfirmDialog
        visible={question === QUESTION.discard}
        title="Discard changes?"
        message="What you entered will be lost."
        confirmLabel="Discard"
        cancelLabel="Keep editing"
        onConfirm={onClose}
        onCancel={() => setQuestion(null)}
      />
      <ConfirmDialog
        visible={question === QUESTION.delete}
        title="Delete expense?"
        message="The expense will disappear from the list and the total."
        confirmLabel="Delete"
        cancelLabel="Keep"
        onConfirm={() => {
          setQuestion(null);
          void deletion.run();
        }}
        onCancel={() => setQuestion(null)}
      />
    </VStack>
  );
}
