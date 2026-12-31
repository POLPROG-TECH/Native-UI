import { Banner, type BannerProps } from '@polprog/native-ui';

export function BannerPlayground(props: Partial<BannerProps>) {
  return (
    <Banner
      variant="info"
      title="Scheduled maintenance"
      message="The service will be read-only on Sunday from 02:00 to 04:00."
      {...props}
    />
  );
}
