const { withDangerousMod } = require('@expo/config-plugins');
const fs = require('fs');
const path = require('path');

module.exports = function withFirebaseFix(config) {
  return withDangerousMod(config, [
    'ios',
    async (config) => {
      const podfilePath = path.join(config.modRequest.platformProjectRoot, 'Podfile');
      let podfile = fs.readFileSync(podfilePath, 'utf8');

      if (!podfile.includes('$RNFirebaseAsStaticFramework')) {
        podfile = podfile.replace(
          "target 'aimusicrecommendationapp' do",
          "$RNFirebaseAsStaticFramework = true\n\ntarget 'aimusicrecommendationapp' do"
        );
        fs.writeFileSync(podfilePath, podfile);
      }

      return config;
    },
  ]);
};
