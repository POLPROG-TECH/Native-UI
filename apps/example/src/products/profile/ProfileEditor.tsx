import { Button, Heading, VStack } from '@polprog/native-ui';
import { SUBMIT_RESULT, useForm } from '@polprog/native-ui/forms';
import { useAndroidBack } from '../shared/useAndroidBack';
import { validateProfile, type Profile } from './profile';
import { ProfileFields } from './ProfileFields';
import { findHandleProblem, saveProfile } from './profileService';

export interface ProfileEditorProps {
  profile: Profile;
  onSaved: (profile: Profile) => void;
  onClose: () => void;
}

export function ProfileEditor({ profile, onSaved, onClose }: ProfileEditorProps) {
  const form = useForm<Profile>({
    initialValues: profile,
    validate: validateProfile,
    asyncValidators: {
      handle: async (handle) => (handle === profile.handle ? undefined : findHandleProblem(handle)),
    },
    onSubmit: async (values) => onSaved(await saveProfile(values)),
  });

  const save = async () => {
    const result = await form.submit();

    if (result === SUBMIT_RESULT.submitted) {
      onClose();
    }
  };

  useAndroidBack(onClose);

  return (
    <VStack gap="sm">
      <Heading level={2}>Edit profile</Heading>
      <ProfileFields form={form} />
      <Button
        title="Save profile"
        loading={form.isSubmitting}
        disabled={!form.isDirty || form.isSubmitting}
        onPress={save}
        testID="profile-save"
      />
      <Button title="Cancel" variant="ghost" disabled={form.isSubmitting} onPress={onClose} />
    </VStack>
  );
}
