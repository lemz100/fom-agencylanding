const mobile = import.meta.glob('@/assets/images/mobile/*.{png,jpg,jpeg,svg}', { eager: true });
const desktop = import.meta.glob('@/assets/images/desktop/*.{png,jpg,jpeg,svg}', { eager: true });

function getFileName(path) {
  return path.split('/').pop().split('.')[0]; // e.g. "feature1"
}

const images = Object.keys(mobile).map((path) => {
  const name = getFileName(path);

  return {
    name,
    mobile: mobile[path].default,
    desktop: desktop[path.replace('/mobile/', '/desktop/')]?.default,
  };
});

export default images;