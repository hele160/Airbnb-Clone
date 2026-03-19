import RayRequest from "..";


export function getHomeGoodPriceData() {
  return RayRequest.get({
    url: "/home/goodprice"
  })
}
export function getHomeHighScoreData() {
  return RayRequest.get({
    url: "/home/highscore"
  })
}
export function getHomeDiscountData() {
  return RayRequest.get({
    url: "/home/discount"
  })
}
export function getHomeHotRecommendData() {
  return RayRequest.get({
    url: "/home/hotrecommenddest"
  })
}