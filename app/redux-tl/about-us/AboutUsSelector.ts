import type { RootStateType } from '../Store';

type AboutUsSelectorsType = {
  getLoading: (state: RootStateType) => boolean;
  getAboutUsData: (state: RootStateType) => string | null | undefined;
};

const AboutUsSelectors: AboutUsSelectorsType = {
  getLoading: (state) => state.aboutUs.isLoading,
  getAboutUsData: (state) => state.aboutUs.data
};

export default AboutUsSelectors;
