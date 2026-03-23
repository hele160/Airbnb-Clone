import styled from "styled-components";

export const InfosWrapper = styled.div`
	max-width: 980px;
	margin: 28px auto 0;
	padding: 0 20px 38px;

	.card {
		padding: 26px 28px;
		margin-bottom: 18px;
		border-radius: 16px;
		background: #ffffff;
		box-shadow: 0 8px 24px rgba(15, 23, 42, 0.08);
	}

	h2,
	h3 {
		margin: 0;
		color: #1f2937;
		text-align: center;
	}

	h3 {
		font-size: 26px;
		line-height: 34px;
		font-weight: 700;
	}

	.name {
		font-size: 34px;
		line-height: 46px;
		font-weight: 800;
	}

	.tags {
		display: flex;
		justify-content: center;
		align-items: center;
		flex-wrap: wrap;
		gap: 12px;
		margin-top: 18px;

		.tag {
			padding: 7px 14px;
			border-radius: 999px;
			font-size: 15px;
			font-weight: 600;
			color: #1f2937;
			background-color: #f3f4f6;
		}
	}

	.recommend-content {
		margin-top: 16px;
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 20px;

		.score {
			.value {
				font-size: 44px;
				font-weight: 800;
				color: #ff385c;
			}

			.suffix {
				margin-left: 6px;
				font-size: 22px;
				font-weight: 600;
				color: #6b7280;
			}
		}

		.meta {
			font-size: 20px;
			color: #4b5563;
			line-height: 1.8;
			text-align: right;
		}
	}

	.intro {
		p {
			margin: 16px 0 0;
			color: #374151;
			line-height: 1.9;
			font-size: 21px;
			text-align: center;
		}
	}

	.reviews {
		.review-item {
			margin-top: 14px;
			padding: 16px 18px;
			border-radius: 12px;
			background: linear-gradient(180deg, #f9fafb 0%, #f3f4f6 100%);

			.date {
				color: #6b7280;
				font-size: 14px;
				font-weight: 600;
			}

			.comment {
				margin-top: 8px;
				color: #111827;
				line-height: 1.8;
				font-size: 18px;
			}
		}

		.empty {
			margin-top: 12px;
			color: #6b7280;
			font-size: 17px;
			text-align: center;
		}
	}

	@media (max-width: 768px) {
		.card {
			padding: 20px 16px;
			border-radius: 12px;
		}

		h3 {
			font-size: 22px;
			line-height: 30px;
		}

		.name {
			font-size: 26px;
			line-height: 36px;
		}

		.recommend-content {
			flex-direction: column;
			align-items: center;

			.meta {
				text-align: center;
				font-size: 17px;
			}
		}

		.intro p {
			font-size: 18px;
			text-align: left;
		}

		.reviews .review-item .comment {
			font-size: 16px;
		}
	}
`;