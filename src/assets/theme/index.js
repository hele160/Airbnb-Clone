const theme = {
  // 配置palette便于MUI识别
  palette: {
    mode: "light",
    primary: {
      main: "#ff385c"
    },
    secondary: {
      main: "#00848A"
    }
  },
  color: {
    primaryColor: "#ff385c",
    secondaryColor: "#00848A"
  },
  text: {
    primaryColor: "#484848",
    secondaryColor: "#222"
  },
  mixin: {
    // 动画效果封装
    boxShadow: `transition: box-shadow 0.25s ease;
      &:hover {
         box-shadow: 0 2px 4px rgba(0,0,0,0.18);
      }`
  }
}
export default theme