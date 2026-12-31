import * as playback from 'jest-playback';
<<<<<<< 9284d2d6b79b8a80a037031ca8eaff9a2649d217
import { fetchVersions, resolveVersion } from '../libs/get-version';
=======
import { fetchVersions, getVersionObject, resolveVersion } from '../libs/get-version';
>>>>>>> 1314f21f80d0bcba9b3ba4eaaf672f74a42fcd34
playback.setup();

const ranges = [
  'latest',
  '^3',
  '3.*.*',
  '3.0.*',
  'v1.*.*',
  'v2.22.*',
  '2.17.1',
  'v2.17.2',
  '2.5.0',
] as const;

describe('get-version', () => {
  it('resolves version ranges', async () => {
    const versions = await fetchVersions();
    for (const range of ranges) {
      expect(resolveVersion(versions, range).version).toMatchSnapshot(range);
    }
<<<<<<< 9284d2d6b79b8a80a037031ca8eaff9a2649d217
=======
  });

  it('resolves an explicit dev build directly from get.pulumi.com', async () => {
    const version = await getVersionObject('3.279.0-alpha.xabc1234');
    expect(version.version).toBe('v3.279.0-alpha.xabc1234');
    expect(version.downloads['linux-x64']).toBe(
      'https://get.pulumi.com/releases/sdk/pulumi-v3.279.0-alpha.xabc1234-linux-x64.tar.gz',
    );
    expect(version.downloads['windows-arm64']).toBe(
      'https://get.pulumi.com/releases/sdk/pulumi-v3.279.0-alpha.xabc1234-windows-arm64.zip',
    );
  });

  it('accepts a v-prefixed explicit dev build', async () => {
    const version = await getVersionObject('v3.279.0-alpha.xabc1234');
    expect(version.version).toBe('v3.279.0-alpha.xabc1234');
>>>>>>> 1314f21f80d0bcba9b3ba4eaaf672f74a42fcd34
  });
});
