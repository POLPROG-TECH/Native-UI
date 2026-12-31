import { Skeleton } from '@polprog/native-ui';
import { useEffect, useState } from 'react';
import { ProductFrame } from '../shared/ProductFrame';
import type { ProductProps } from '../shared/productProps';
import { answer } from '../shared/simulatedService';
import { FIRST_PROFILE, type Profile } from './profile';
import { ProfileCard } from './ProfileCard';
import { ProfileEditor } from './ProfileEditor';

function useProfile() {
  const [profile, setProfile] = useState<Profile | null>(null);

  useEffect(() => {
    let isCurrent = true;

    void answer(FIRST_PROFILE).then((loaded) => {
      if (isCurrent) {
        setProfile(loaded);
      }
    });

    return () => {
      isCurrent = false;
    };
  }, []);

  return { profile, setProfile };
}

function SpecialistProfile() {
  const { profile, setProfile } = useProfile();
  const [isEditing, setIsEditing] = useState(false);

  if (!profile) {
    return <Skeleton.Card accessibilityLabel="Loading the profile" />;
  }

  if (!isEditing) {
    return <ProfileCard profile={profile} onEdit={() => setIsEditing(true)} />;
  }

  return (
    <ProfileEditor profile={profile} onSaved={setProfile} onClose={() => setIsEditing(false)} />
  );
}

export function ProfileProduct({ onBack }: ProductProps) {
  return (
    <ProductFrame
      title="Profile"
      note="The person, the taken handles and the search server are simulated."
      onBack={onBack}
    >
      <SpecialistProfile />
    </ProductFrame>
  );
}
