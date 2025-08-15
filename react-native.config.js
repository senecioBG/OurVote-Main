module.exports = {
  dependencies: {
    '@rnmapbox/maps': {
      platforms: {
        android: {
          sourceDir: '../node_modules/@rnmapbox/maps/android',
          packageImportPath: 'import com.rnmapbox.maps.RNMBXPackage;',
          packageInstance: 'new RNMBXPackage()',
        },
      },
    },
  },
};