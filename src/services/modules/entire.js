import RayRequest from "..";

export function getEntireRoomList(offset = 0, size = 20) {
    return RayRequest.get({
      url: "entire/list",
      params: {
        offset,
        size
      }
    })
}