import React, { memo } from "react";
import { useSelector } from "react-redux";
import { InfosWrapper } from "./style";

const DetailInfos = memo(() => {
  const { detailInfo } = useSelector((state) => ({
    detailInfo: state.detail.detailInfo,
  }));

  const verifyMessages = detailInfo?.verify_info?.messages || [];
  const reviews = detailInfo?.reviews || [];

  return (
    <InfosWrapper>
      <section className="base-info card">
        <h2 className="name">{detailInfo?.name}</h2>
        <div className="tags">
          {verifyMessages.map((item) => (
            <span className="tag" key={item}>
              {item}
            </span>
          ))}
        </div>
      </section>

      <section className="recommend card">
        <h3>推荐指数</h3>
        <div className="recommend-content">
          <div className="score">
            <span className="value">{detailInfo?.star_rating || 0}</span>
            <span className="suffix">/5.0</span>
          </div>
          <div className="meta">
            <div>{detailInfo?.reviews_count || 0} 条评价</div>
            <div>
              每晚 {detailInfo?.price_format || `￥${detailInfo?.price || 0}`}
            </div>
          </div>
        </div>
      </section>

      <section className="intro card">
        <h3>房间介绍</h3>
        <p>
          这是一套{verifyMessages[0] || "舒适房源"}，基本格局为
          {verifyMessages[1] || "1室1卫1床"}。
          房源位于交通便利区域，适合情侣、朋友短住或轻度差旅。
        </p>
      </section>

      <section className="reviews card">
        <h3>住客评价</h3>
        {reviews.length === 0 ? (
          <div className="empty">暂无评价</div>
        ) : (
          reviews.slice(0, 3).map((item) => (
            <div className="review-item" key={item.review_id}>
              <div className="date">{item.localized_date}</div>
              <div className="comment">{item.comments}</div>
            </div>
          ))
        )}
      </section>
    </InfosWrapper>
  );
});

export default DetailInfos;
