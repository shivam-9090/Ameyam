import { ButtonLink, Tag } from '../components/UI'


export function NotFound() {
  return (
    <>
<section className="wrap intro">
  <Tag>Error 404</Tag>
  <h1>{"Page "}<em>not found.</em></h1>
  <p>That address doesn’t lead to a page on our site.</p>
</section>
<div className="wrap block">
  <ButtonLink href="/">Back home</ButtonLink>
</div>
    </>
  )
}
