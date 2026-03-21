import PropTypes from "prop-types";
import Pagination from "@mui/material/Pagination";
import React, { memo } from "react";
import { PaginationWrapper } from "./style";
import { useDispatch, useSelector } from "react-redux";
import { fetchEntireDataAction } from "@/store/modules/entire";

const EntirePagination = memo(() => {
  const { totalCount, currentPage, roomList} = useSelector((state) => ({
    totalCount: state.entire.totalCount,
    currentPage: state.entire.currentPage,
    roomList: state.entire.roomList,
  }));

  // 点击事件处理
  const dispatch = useDispatch();
  const pageChangeHandle = (event, value) => {
    window.scrollTo(0, 0);
    dispatch(fetchEntireDataAction(value - 1));
  };

  const totalPage = Math.ceil(totalCount / 20);

  return (
    <PaginationWrapper>
      {roomList?.length > 0 && (
        <div className="info">
          <Pagination
            count={totalPage}
            page={currentPage + 1}
            color="black"
            size="large"
            onChange={pageChangeHandle}
          />
          <div className="desc">
            第 {currentPage * 20 + 1} - {currentPage * 20 + 20} 处房源，共超过{" "}
            {totalCount} 个
          </div>
        </div>
      )}
    </PaginationWrapper>
  );
});

EntirePagination.propTypes = {};

export default EntirePagination;
