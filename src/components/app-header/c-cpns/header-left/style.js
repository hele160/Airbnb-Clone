import styled from "styled-components"

export const LeftWrapper = styled.div`
  flex: 1;
  display: flex;
  align-items: center;
  .logo {
    color: ${props => props.theme.color.primary};
    cursor: pointer;
    margin-left: 25px;
  }
  
  
`