import styled from "styled-components";


export const PaginationWrapper = styled.div`
  display: flex;
  justify-content: center;
  .info {
    .MuiPaginationItem-icon {
      font-size: 27px;
    }
    .MuiPaginationItem-page {
      margin: 0 8px;
      &:hover {
        text-decoration: underline;
      }
    }
    .MuiPaginationItem-page.Mui-selected {
      background-color: #222;
      color: #fff;
    }
    display: flex;
    flex-direction: column;
    align-items: center;

    .desc {
      margin-top: 16px;
      font-size: 17px;
      color: #222;
    }
  }
`