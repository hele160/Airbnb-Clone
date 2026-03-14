import RayRequest from "..";


export function getHomeGoodPriceData() {
  return RayRequest.get({
    url: "/home/goodprice"
  })
}