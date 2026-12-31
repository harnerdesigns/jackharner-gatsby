import React from "react"
import { graphql } from "gatsby"

import Layout from "../components/layout"
import PageTitle from "../components/pageTitle"
import SEO from "../components/seo"

const Printing = ({data}) => {

    const post = data.markdownRemark
    return(<Layout>
        <SEO title={post.frontmatter.title + " - 3D Printing"} />
        <PageTitle>{post.frontmatter.title}</PageTitle>
        <section className="slim black content">
            <main className="post__body printing-page" dangerouslySetInnerHTML={{ __html: post.html }} />

        </section>

    </Layout>)
}

export default Printing 


export const pageQuery = graphql`
query PrintingPageQuery {
  markdownRemark(fileAbsolutePath: {regex: "/3d-printing.md/"}) {
    frontmatter {
      title
    }
    html
    
  }
}
`