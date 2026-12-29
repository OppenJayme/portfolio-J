# Portfolio design

The portfolio is for recruiters reviewing Ivan Jayme for junior analytics roles. The homepage opens with his name, a short introduction, and direct links to his work and CV. The featured project is the WWTT reporting automation from his Lexmark/Xerox internship, using the supplied name-redacted preview. His portrait sits with his background in About.

The cover uses a cool off-white (#f7f8fc), dark navy text (#17233b), and blue links and dots (#2b47b5). Manrope is hosted locally under its existing font license. Underlined text marks links. Large dashboard images retain their aspect ratios, and the supporting project index uses smaller previews.

Ivan chose [Yan Holtz’s portfolio](https://www.yan-holtz.com/) as a reference for a simple layout with a playful background. The homepage uses an original abstract dot field that responds to the pointer. The field redraws on input or resize, and shows a still composition with reduced motion enabled. Project images move slightly as they enter view on supported browsers, with a static fallback.

On supported browsers the contour field fades as the introduction leaves view, while the featured dashboard opens outward to its full width. Keyboard focus reveals the full dashboard immediately, and reduced motion uses the still layout.

The centered introduction fills the first viewport below the header. The contours drift behind expanding rings inspired by [Magic UI’s Ripple](https://magicui.design/docs/components/ripple). The pattern is faint behind the text and stronger on the right. Both animations can be paused and respect reduced motion. The contour artwork is [Topography by Steve Schoger, Hero Patterns](https://github.com/sschoger/hero-patterns/blob/master/svg/topography.svg), under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). It is recolored blue, resized and faded in CSS, and served locally.

The eight case studies retain their source links and attribution. The WWTT time comparison lives on its case page, beside the original reporting evidence. Case figures retain keyboard-accessible enlargement. Data engineering appears as a learning goal. See [content sources](content-sources.md) and the [WWTT redaction notes](wwtt-redaction.md) for asset provenance.
