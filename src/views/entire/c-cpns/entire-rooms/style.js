import styled from "styled-components";


export const RoomWrapper = styled.div`
  padding: 40px 30px;
  position: relative;
  margin-top: 128px;
   .list {
    display: flex;
    flex-wrap: wrap;
   }
   h2 {
      margin: 0 0 10px 16px;
      font-size: 22px;
      font-weight: 700;
      color: #222;
   }
   > .cover {
      position: absolute;
      top: 0;
      bottom: 0;
      right: 0;
      left: 0;
      background-color: rgba(255,255,255,0.7);
   }

`