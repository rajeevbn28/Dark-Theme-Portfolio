import { FC } from "react";

import { configs } from "shared/content/Content";
import { PageHeader } from "shared/page-header/PageHeader";
import { onMailTo } from "utils/Functions";
import { Socials } from "shared/socials/Socials";

export const Footer: FC = () => {
    return (
        <>
            <PageHeader label="SAY HI" />
            <div style={{ paddingBottom: "8px", display: "flex", alignItems: "center", overflow: "hidden" }}>
                <h2
                    onClick={onMailTo}
                    style={{ cursor: "pointer", fontSize: "24px", margin: 0 }}
                >
                    {configs.common.email}
                </h2>
            </div>
            <p>
                If you want to know more about my experiences and journey, or just talk in general, get in touch! ✌️
            </p>
            <div style={{ paddingTop: "64px" }}>
                <Socials delay={100} exclude={["mail"]} />
            </div>
            <footer
                style={{
                    paddingTop: "16px",
                    paddingBottom: "8px",
                    fontSize: "14px",
                    display: "flex",
                    justifyContent: "space-between",
                    flexWrap: "wrap",
                    gap: "8px",
                    color: "var(--chakra-colors-gray-500)",
                }}
            >
                <span>
                    Based on the portfolio template by{" "}
                    <a
                        href="https://github.com/hrishikeshpaul/portfolio-template-v2"
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{ color: "var(--rj-colors-primary-500, inherit)", fontWeight: 600 }}
                    >
                        Hrishikesh Paul
                    </a>
                    .
                </span>
                <span>&copy; {new Date().getFullYear()} All rights reserved.</span>
            </footer>
        </>
    );
};
