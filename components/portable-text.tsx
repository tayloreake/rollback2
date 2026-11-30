import { PortableTextComponents } from '@portabletext/react'
import { urlFor } from '../lib/sanity'

export const portableTextComponents: PortableTextComponents = {
    types: {
        image: ({ value }) => {
            // An image block with no asset (e.g. left empty in Studio) must not
            // crash the whole article: urlFor() throws on it.
            let imageUrl = value?.asset?.url || null
            if (!imageUrl && value?.asset) {
                try { imageUrl = urlFor(value).width(800).url() } catch { imageUrl = null }
            }
            if (!imageUrl) return null
            return (
                <div style={{ margin: '2rem 0' }}>
                    <img
                        src={imageUrl}
                        alt={value.alt || ' '}
                        style={{ width: '100%', borderRadius: '12px' }}
                    />
                </div>
            )
        },
    },
    block: {
        normal: ({ children }) => <>{children}</>,
    },
}
