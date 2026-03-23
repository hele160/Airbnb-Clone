import PropTypes from "prop-types";
import React, { memo, useEffect, useState, useRef } from "react";
import { CSSTransition, SwitchTransition } from "react-transition-group";
import { BrowserWrapper } from "./style";
import classNames from "classnames";
import IconClose from "@/assets/svg/icon-close";
import IconArrowLeft from "@/assets/svg/icon-arrow-left";
import IconArrowRight from "@/assets/svg/icon-arrow-right";
import IconTriangleArrowBottom from "@/assets/svg/icon-triangle-arrow-bottom";
import IconTriangleArrowTop from "@/assets/svg/icon-triangle-arrow-top";
import Indicator from "../indicator";

const PictureBrowser = memo((props) => {
  const { pictureUrls, closeClick } = props;
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isNext, setIsNext] = useState(true);
  const [showList, setShowList] = useState(true);
  // 解决React-transition-group与最新版本React的兼容性问题
  const imgRef = useRef(null);
  // 当进入图片浏览器时，需要将原来界面的滚动功能消除
  useEffect(() => {
    document.body.style.overflow = "hidden";
    // 当关闭时，自动恢复滚动
    return () => {
      document.body.style.overflow = "auto";
    };
  }, []);
  // 定义关闭图片浏览器事件，传入关闭事件(即将show设置为为false)，传入时需要判断是否为空，以免发生报错
  function closeShowBtnHandle() {
    if (closeClick) closeClick();
  }
  // 点击事件：更新图片索引，更换图片
  function clickIconHandle(isNext) {
    let newIndex = isNext ? currentIndex + 1 : currentIndex - 1;
    const lastIndex = pictureUrls.length - 1;
    if (newIndex < 0) newIndex = lastIndex;
    if (newIndex > lastIndex) newIndex = 0;
    setCurrentIndex(newIndex);
    setIsNext(isNext);
  }

  return (
    <BrowserWrapper $isNext={isNext} $showList={showList}>
      <div className="top">
        <div className="close-btn" onClick={closeShowBtnHandle}>
          <IconClose />
        </div>
      </div>
      {/* 图片显示 */}
      <div className="slider">
        <div className="control">
          <div className="btn left" onClick={() => clickIconHandle(false)}>
            <IconArrowLeft width="77" height="77" />
          </div>
          <div className="btn right" onClick={() => clickIconHandle(true)}>
            <IconArrowRight width="77" height="77" />
          </div>
        </div>
        <div className="picture">
          <SwitchTransition mode="out-in">
            <CSSTransition
              key={pictureUrls[currentIndex]}
              classNames="pic"
              timeout={{ enter: 300, exit: 120 }}
              nodeRef={imgRef}
            >
              <img
                ref={imgRef}
                src={pictureUrls[currentIndex]}
                alt="detail picture"
              />
            </CSSTransition>
          </SwitchTransition>
        </div>
      </div>
      {/* 指示器 */}
      <div className="indicator">
        <div className="info">
          <div className="desc">
            <div className="count">
              <span>
                {currentIndex + 1} / {pictureUrls?.length || 0} :
              </span>
              <span className="right-count">room apartment 图片{currentIndex + 1}</span>
            </div>
            <div className="toggle" onClick={() => setShowList(!showList)}>
              <span>{showList ? "隐藏" : "显示"}照片列表</span>
              {showList ? (
                <IconTriangleArrowBottom />
              ) : (
                <IconTriangleArrowTop />
              )}
            </div>
          </div>
          <div className="list">
            <Indicator currentIndex={currentIndex}>
              {pictureUrls?.map((item, index) => {
                return (
                  <div
                    className={classNames("item", {
                      active: currentIndex === index,
                    })}
                    key={item}
                    onClick={()=>setCurrentIndex(index)}
                  >
                    <img src={item} alt="picture" />
                  </div>
                );
              })}
            </Indicator>
          </div>
        </div>
      </div>
    </BrowserWrapper>
  );
});

PictureBrowser.propTypes = {
  pictureUrls: PropTypes.array,
  closeClick: PropTypes.func,
};

export default PictureBrowser;
