import styled from 'styled-components'

export const HomeWrapper = styled.div`
  /* ">" 表示直接子元素 */
  > .content {
    width: 1032px;
    margin: 0 auto;
  }

  .good-price {
    margin-top: 30px;

    .room-list {
      display: flex;
      flex-wrap: wrap;
      margin: 0 -8px;
    }
  }
`