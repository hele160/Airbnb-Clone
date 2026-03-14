import styled from 'styled-components'

export const HomeWrapper = styled.div`
  /* ">" 表示直接子元素 */
  > .content {
    width: 1032px;
    margin: 0 auto;
    background-color: ${props=> props.theme.color.primaryColor};
  }
`