import type { GetServerSideProps } from 'next';
import { GEN3_COMMONS_NAME } from '@gen3/core';
import { ContentSource } from '@gen3/frontend';
import LampLanding, {
  type LampLandingConfig,
} from '@/components/Lamp/LampLanding';
import { getLoginStatus } from '@/lib/auth/getLoginStatus';

interface Props {
  config: LampLandingConfig;
  loggedIn: boolean;
}

// The Lamp's own landing page instead of @gen3/frontend's LandingPage: standalone, without the
// Gen3 navigation bar and footer. Public: src/proxy-impl.ts lets "/" through.
const Home = ({ config, loggedIn }: Props) => (
  <LampLanding config={config} loggedIn={loggedIn} />
);

export const getServerSideProps: GetServerSideProps<Props> = async (
  context,
) => {
  const config = await ContentSource.getContentDatabase().get<LampLandingConfig>(
    `${GEN3_COMMONS_NAME}/landingPage.json`,
  );
  const loginStatus = await getLoginStatus(context.req.headers.cookie || '');
  return {
    props: { config, loggedIn: loginStatus.status === 'issued' },
  };
};

export default Home;
