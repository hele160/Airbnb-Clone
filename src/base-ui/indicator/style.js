import styled from "styled-components";

export const IndicatorWrapper = styled.div`
    overflow: hidden;
   .indicator-list {
    display: flex;
    position: relative;
    transition: transform 250ms ease;
    > * {
      flex-shrink: 0;
    }
   }
`