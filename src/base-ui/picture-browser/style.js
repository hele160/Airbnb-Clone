import styled from "styled-components";

export const BrowserWrapper = styled.div`
  position: fixed;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  z-index: 999;

  display: flex;
  flex-direction: column;

  background-color: #333;

  .top {
    position: relative;
    height: 86px;

    .close-btn {
      position: absolute;
      top: 15px;
      right: 30px;
      cursor: pointer;
    }
  }

  .slider {
    position: relative;
    display: flex;
    justify-content: center;
    flex: 1;

    .control {
      position: absolute;
      z-index: 1;
      left: 0;
      right: 0;
      top: 0;
      bottom: 0;
      display: flex;
      justify-content: space-between;
      color: #fff;

      .btn {
        display: flex;
        justify-content: center;
        align-items: center;
        width: 83px;
        height: 100%;
        cursor: pointer;
      }
    }

    .picture {
      position: relative;
      height: 100%;
      overflow: hidden;
      width: 100% ;
      max-width: 105vh ;
      border-radius: 22px;
      overflow: hidden;

      
      img {
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        margin: 0 auto;
        height: 100%;
        width: 100%;
        border-radius: 22px;
        user-select: none;
      }

      /* 动画的样式 */
      .pic-enter {
        transform: scale(0.8) translateX(${props => props.$isNext ? "40px" : "-40px"});
        opacity: 0;
      }

      .pic-enter-active {
        transform: scale(1) translateX(0);
        opacity: 1;
        transition: all 300ms cubic-bezier(0.25, 0.46, 0.45, 0.94);
      }

      .pic-exit {
        opacity: 1;
        transform: scale(1);
      }

      .pic-exit-active {
        opacity: 0;
        transform: scale(0.9);
        transition: all 120ms cubic-bezier(0.4, 0, 0.2, 1);
      }

    }
  }

  .indicator {
    display: flex;
    justify-content: center;
    height: 140px;
    margin-top: 10px;

    .info {
      position: absolute;
      bottom: 10px;
      max-width: 105vh;
      color: #fff;
      margin-bottom: 24px;

      .desc {
        display: flex;
        justify-content: space-between;

        .right-count {
          margin-left: 8px;
        }

        .toggle {
          cursor: pointer;
        }
      }

      .list {
        margin-top: 3px;
        overflow: hidden;
        transition: height 300ms ease;
        height: ${props => props.$showList ? "67px": "0"};

        .item {
          margin-right: 15px;
          cursor: pointer;
          overflow: hidden;
          

          img {
            height: 67px;
            opacity: 0.5;
            border-radius: 12px;
          }

          &.active {
            img {
              opacity: 1;
              border-radius: 12px;
            }
          }
        }
      }
    }
  }
`