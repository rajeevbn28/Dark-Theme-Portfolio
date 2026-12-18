import { FC } from "react";

import { Box } from "@chakra-ui/react";

import { ArticleTitle } from "pages/about/common/title/Title";
import { configs } from "shared/content/Content";

interface BlogItem {
    id: string;
    title: string;
    link: string;
}

export const Blog: FC = () => {
    return (
        <>
            <ArticleTitle title="Blog" />
            <br />
            {(configs.about.blog as BlogItem[]).map((item) => (
                <Box py="2" key={item.id}>
                    <a href={item.link} target="_blank" rel="noopener noreferrer">
                        {item.title}
                    </a>
                </Box>
            ))}
        </>
    );
};
