export type BlogPostBody = {
  slug: string;
  readTime: string;
  category: string;
  body: string[];
};

export const blogContent: Record<string, BlogPostBody> = {
  "react-performance": {
    slug: "react-performance",
    readTime: "3 min read",
    category: "Frontend",
    body: [
      "Most of the React performance problems I've fixed in four years of building dashboards weren't exotic. They were the same handful of mistakes, repeated across screens that grew faster than anyone planned. The good news is that you rarely need a rewrite. You need to measure first, then make a few targeted changes.",
      "Start with the React DevTools Profiler, not your intuition. Record an interaction, such as typing in a search box or switching a filter, and look at which components re-rendered and how long each commit took. On an admin dashboard I worked on, a single filter change was re-rendering a 500-row table, the sidebar, and the header, simply because filter state lived at the top of the page.",
      "That points to the cheapest fix there is: move state down. If only the table needs the filter value, keep the state next to the table. When state has to live higher up, split the tree so the expensive parts receive stable props. Colocating state removes whole branches from the render path without a single memo call.",
      "Then use memoisation deliberately. React.memo only helps when props are referentially stable, so pair it with useCallback for handlers and useMemo for derived arrays and objects. A pattern I use constantly: compute filtered and sorted rows inside useMemo keyed on the raw data and the filter, so typing in an unrelated input doesn't re-sort 500 records. Don't wrap everything, though. Memoisation has its own cost, and the Profiler will tell you whether it paid off.",
      "Long lists are the next big win. Rendering hundreds of DOM rows that nobody can see is wasted work. Virtualise them with a library like TanStack Virtual, or paginate on the server. For feeds and image grids, an IntersectionObserver lets you lazy-load content only as it approaches the viewport, which keeps initial render cheap.",
      "Keep urgent and non-urgent updates apart. useTransition and useDeferredValue let you keep an input responsive while the heavy list update happens in the background. In a search-as-you-type field, deferring the filtered list makes the difference between a UI that feels stuck and one that feels instant.",
      "Finally, look at what you ship. Code-split heavy routes and rarely used modals with dynamic imports, check your bundle for accidentally imported libraries, and serve properly sized images. In Next.js, next/image and route-level splitting handle a lot of this for you. Measure, fix the biggest thing, and measure again. That loop beats any checklist.",
    ],
  },
  "accessible-web": {
    slug: "accessible-web",
    readTime: "3 min read",
    category: "UI",
    body: [
      "Teaching taught me something that shapes how I build interfaces: if a learner can't reach the material, the material doesn't exist for them. Accessibility is the same idea applied to software. If someone can't operate your form with a keyboard or understand your page with a screen reader, your product simply doesn't work for them.",
      "The foundation is semantic HTML, and it's free. Use a real button for actions and a real anchor for navigation. Use headings in order, label every input with a label element, and wrap your layout in landmarks like header, nav, main and footer. Most of the accessibility bugs I find in code reviews come from a div with an onClick pretending to be a button. It can't be focused, it doesn't respond to Enter or Space, and screen readers don't announce it as interactive.",
      "Next, make keyboard navigation work properly. Tab through every page you build. Focus should move in a logical order, never get trapped, and always be visible. Removing outline without replacing it with a clear focus-visible style is one of the most common regressions in polished UIs. In Tailwind, focus-visible:ring utilities make a good-looking replacement trivial.",
      "Modals and menus need extra care. When a dialog opens, move focus into it, keep Tab cycling inside it, close it on Escape, and return focus to the trigger when it closes. The native dialog element now handles much of this, and libraries like Radix or Headless UI get the details right if you need custom behaviour.",
      "Use ARIA to fill gaps, not to replace HTML. aria-label on icon-only buttons, aria-expanded on disclosure toggles, aria-current on the active nav link, and aria-live regions for async status messages like 'Saved' or form errors. Wrong ARIA is worse than none, because it actively lies to assistive technology.",
      "Don't forget visual and motion accessibility. Check text contrast against WCAG AA (4.5:1 for body text), never use colour as the only signal of state, and respect prefers-reduced-motion. On this portfolio, the reveal animations check reduced-motion and step back for users who have asked their system for less movement.",
      "Finally, test with real tools. Run Lighthouse or axe for the quick wins, then spend ten minutes with VoiceOver or NVDA on your main flows. Automated tools catch maybe a third of issues. The rest only shows up when you actually try to use the thing the way your users do.",
    ],
  },
  "nextjs-16": {
    slug: "nextjs-16",
    readTime: "3 min read",
    category: "Frontend",
    body: [
      "I rebuilt this portfolio on Next.js 16, so this is a practical tour of what actually changed when I moved over, rather than a list of release-note bullet points.",
      "The first thing you notice is speed. Turbopack is now the default bundler for both next dev and next build, so you don't need a flag any more. On a project this size, cold starts and rebuilds feel close to instant. If you have a custom webpack config you can still opt out, but for most App Router projects there's nothing to configure.",
      "The biggest breaking change is that request APIs are fully async. params and searchParams in pages, layouts and generateMetadata are now Promises, as are cookies(), headers() and draftMode(). The blog post you're reading is a dynamic route typed as params: Promise<{ slug: string }>, and the first line of the page is const { slug } = await params. Once you've seen it a couple of times it becomes second nature, and the official codemod handles most of the migration.",
      "Middleware has been renamed. The middleware file convention is deprecated in favour of proxy.ts, which makes its job clearer: it runs before a route renders, to handle redirects, rewrites, headers and auth checks. The logic is the same, but renaming the file and the exported function is part of the upgrade.",
      "Caching has become more explicit. Cache Components and the 'use cache' directive let you mark exactly what should be cached, cacheLife and cacheTag control how long it lives and how it's invalidated, and revalidateTag gained a cache-life profile argument. There's also updateTag for read-your-own-writes in Server Actions, so a user sees their own change immediately after submitting a form.",
      "Next 16 also ships with React 19.2 and stable React Compiler support. The compiler memoises components automatically, which removes a lot of the hand-written useMemo and useCallback you'd otherwise need. It's opt-in, so turn it on and profile before you delete your manual optimisations.",
      "A few smaller things are worth knowing too. next lint has been removed, so call ESLint directly with a flat config. next/image has stricter defaults around local images with query strings and cache TTLs. Parallel routes now require an explicit default.js. My advice is to run the codemod, read the version 16 upgrade guide once end to end, and let the build errors tell you what's left.",
    ],
  },
  "chemical-reactions-to-code": {
    slug: "chemical-reactions-to-code",
    readTime: "3 min read",
    category: "Career",
    body: [
      "I studied Pure and Applied Chemistry at the University of Lagos, and for a long time I assumed that's where my career would stay: labs, titrations, reaction mechanisms. Software arrived quietly, at night, after the day's lectures and tutoring sessions were done.",
      "Those late-night sessions started small: HTML pages, CSS that refused to centre, JavaScript that worked for reasons I didn't yet understand. What kept me going wasn't talent. It was a habit chemistry had already drilled into me: show up, run the experiment, write down what happened, and adjust.",
      "Chemistry is a discipline of controlled variables. You change one thing and observe the result. Debugging turned out to be exactly the same. When a component misbehaved, I stopped changing five things at once. I isolated the variable, reproduced the failure, and tested one hypothesis at a time. That lab-notebook mindset is still how I approach bugs today.",
      "The second lesson was about precision. In a lab, a misread unit or a contaminated sample ruins hours of work. In code, a missing dependency in a useEffect or an off-by-one in a pagination calculation does the same. Chemistry made me comfortable being careful, and comfortable being wrong, as long as I found out why.",
      "Night practice also taught me consistency over intensity. I didn't learn React in one heroic weekend. I learned it in hundreds of short evening sessions, one concept at a time: state, then effects, then data fetching, then routing. Small daily reactions, run over and over, eventually produce a stable product.",
      "Today I build dashboards and product interfaces with React, Next.js and TypeScript, and I use AI tools like Claude and ChatGPT to speed up planning and debugging. The tools have changed, but the method hasn't: form a hypothesis, test it, observe, refine. I'm still running experiments. They just happen in a browser now.",
      "If you're coming to code from another field, don't treat your background as something to apologise for. It's an asset. The habits you built elsewhere, whether rigour, patience or curiosity, are exactly what make you a better engineer.",
    ],
  },
  "solving-real-problems": {
    slug: "solving-real-problems",
    readTime: "3 min read",
    category: "Impact",
    body: [
      "Living and building in Lagos, you see problems everywhere: long queues, paper-based records, information that's hard to find, and services that only work if you know someone. That can be overwhelming. It's also why I believe software is one of the most practical tools we have for improving everyday life in Nigeria.",
      "The most meaningful tech here isn't always the flashiest. It's the internal dashboard that replaces a stack of spreadsheets, the booking flow that saves someone a three-hour trip, the learning platform that lets a student revise when the power is on and the data plan allows. My contract work digitising reporting workflows showed me how much friction disappears when records are simply organised and searchable.",
      "Building for Nigerian users means designing for real constraints. Connections can be slow and expensive, so I keep bundles small, lazy-load images, and cache data sensibly with tools like React Query so screens don't refetch everything on every visit. Many users are on mid-range Android phones, so I test on small viewports first, not last.",
      "Trust matters as much as performance. People have been burned by apps that lose their data or money. Clear loading and error states, honest confirmation messages, and predictable flows are not polish. They are what makes someone willing to use the product a second time.",
      "Education is the area I care about most. From tutoring at Y-Squared and Street Kids Matter, I know how much a student's progress depends on access: to good explanations, to practice material, to feedback. Even a simple, well-built learning interface can extend a good teacher's reach far beyond one classroom.",
      "Healthcare, transportation and small-business operations have the same pattern. The problems are often less about missing technology and more about information that isn't flowing. Good frontend engineering, meaning clear interfaces on top of reliable APIs, is how that information reaches the people who need it.",
      "I don't think one app changes a country. But one well-built app can change how a clinic runs, how a school tracks progress, or how a business serves its customers. Stack enough of those together and the impact becomes very real. That's the work I want to keep doing, one product at a time.",
    ],
  },
  "beyond-code": {
    slug: "beyond-code",
    readTime: "3 min read",
    category: "Impact",
    body: [
      "Before I was writing components, I was writing on whiteboards. I've spent years teaching Mathematics, Chemistry and Biology to secondary school students, and that experience shapes how I build software more than any course I've taken.",
      "Teaching forces you to understand something properly. You can't explain stoichiometry or quadratic equations to a struggling sixteen-year-old by repeating the textbook. You have to find the model in their head, see where it breaks, and rebuild from there. Debugging someone else's understanding turns out to be excellent practice for debugging code.",
      "It also taught me empathy for users. A confused student and a confused user behave the same way. They hesitate, guess, and quietly give up. When I design an onboarding flow or an error message, I picture a learner who's trying their best but missing one piece of context. Good UI, like good teaching, gives them that piece at exactly the right moment.",
      "Mentorship has made me a better collaborator too. Explaining my code to a teammate, writing a clear pull request description, or breaking a vague feature into small, testable steps all draw on the same skill: making complex ideas digestible. I use AI tools for scaffolding and refactoring, but explaining why the code is shaped the way it is remains my job, and teaching keeps that muscle strong.",
      "Science teaching in particular rewards visual thinking. I lean on sketches, diagrams and analogies to make abstract ideas concrete. In frontend work, the same instinct shows up in how I structure dashboards: show the relationship first, then the detail, and never make someone read a wall of numbers to find the one that matters.",
      "Most importantly, teaching keeps me humble and curious. Every cohort asks questions I hadn't considered. Every codebase does too. Staying a learner, while helping others learn, is the most reliable way I know to keep growing.",
      "So mentorship isn't a side activity to my engineering career. It's one of its foundations. The best code I write and the best lessons I teach come from the same place: patience, clarity and genuine care about whether the other person succeeds.",
    ],
  },
  "why-i-still-teach": {
    slug: "why-i-still-teach",
    readTime: "3 min read",
    category: "Impact",
    body: [
      "People sometimes ask why I still teach when I could spend every hour building products. The honest answer is that teaching is where my sense of purpose is clearest, and it makes me better at everything else I do.",
      "I founded Y-Squared Tutorials in 2019 to help secondary school students master Mathematics, Chemistry and Biology. Since then I've mentored more than 100 students through one-on-one and group sessions, built custom revision notes and WAEC and UTME strategies, and watched over 30 of them gain admission into Nigerian universities to study Medicine, Engineering and the sciences.",
      "The grades matter, but they aren't the whole story. The real shift happens when a student who has decided they're 'not a science person' solves a problem on their own and realises the subject was never beyond them. Y-Squared was always about that moment: helping young people believe in their potential.",
      "My work with Street Kids Matter is different, and in many ways more humbling. As an academic tutor with the NGO, under the leadership of Mrs. Ajibola Malakiu, I work with street-involved children who often have large gaps in their schooling. The goal is to rebuild their academic confidence and get them ready to return to school without falling further behind.",
      "There, traditional teaching doesn't always land. I rely on storytelling, sketches, charts and everyday analogies to make basic science concrete. Trust comes before content. A safe, patient learning environment does more than any worksheet. Seeing a child move from fear to curiosity is one of the most rewarding things I've experienced.",
      "These experiences feed straight back into my engineering. They've taught me to explain complex ideas simply, to design for people who are anxious or unfamiliar with a system, and to measure success by whether someone can actually use what I've built.",
      "So I still teach because it keeps me grounded in why technology matters. Code is a tool. Education is a lifeline. When I get to combine the two, I'm doing the work I care about most.",
    ],
  },
  "react-query": {
    slug: "react-query",
    readTime: "3 min read",
    category: "Frontend",
    body: [
      "For a long time my data fetching looked like everyone else's: a useEffect, a loading flag, an error flag, a data state, and a growing pile of edge cases around refetching and stale data. React Query (now TanStack Query) replaced almost all of that in the dashboards I build. Here's the ten-minute version of why.",
      "The core idea is that server state is different from UI state. Data from an API is owned by the server, can go out of date, and is often needed by several components at once. React Query gives it a cache keyed by a queryKey, such as ['users', page, filter], and handles fetching, caching, deduplication and background updates for you.",
      "The basic hook is useQuery({ queryKey, queryFn }). It returns data, isPending, isError, error and isFetching. If three components ask for the same key at the same time, only one request goes out. That alone removes a lot of duplicated network calls in a typical dashboard.",
      "The two settings that confuse people most are staleTime and gcTime. staleTime controls how long data is considered fresh. The default is 0, which means React Query will refetch in the background on mount or window focus. gcTime, formerly cacheTime, controls how long unused data stays in memory before it's garbage-collected. For reference data that rarely changes, I set staleTime to a few minutes, which cuts down on needless refetches.",
      "Writes go through useMutation. After a successful mutation, call queryClient.invalidateQueries({ queryKey: ['users'] }) and every list showing users refetches automatically. For snappier UIs you can update the cache optimistically in onMutate and roll back in onError, so the user sees the change instantly.",
      "A few more features earn their keep quickly. placeholderData: keepPreviousData keeps the old page visible while the next page loads in a paginated table. useInfiniteQuery handles 'load more' feeds. The Devtools panel shows every query, its status and its cached data, which makes debugging much easier.",
      "Start small: wrap your app in a QueryClientProvider, convert one useEffect fetch to useQuery, and delete the loading and error boilerplate around it. Once you see how much code disappears, you won't want to go back.",
    ],
  },
  "nodejs-render": {
    slug: "nodejs-render",
    readTime: "3 min read",
    category: "DevOps",
    body: [
      "Most of my work is on the frontend, but plenty of projects need a small Node.js API behind them. Render has become my go-to for deploying those quickly. Here's the step-by-step process I follow, from local development to a live URL.",
      "First, prepare the app. Make sure package.json has a start script, such as node dist/server.js for a compiled TypeScript or NestJS app, and a build script if you compile. Most importantly, listen on the port Render gives you: const port = process.env.PORT || 3000. Hard-coding a port is the most common reason a first deploy fails its health check.",
      "Move every secret and environment-specific value into environment variables: database URLs, JWT secrets, API keys and allowed CORS origins. Commit a .env.example with the variable names but never the values, and check that .env is in your .gitignore. Pin your Node version with an engines field or a .node-version file so production matches your machine.",
      "Push the code to GitHub, then in Render create a new Web Service and connect the repository. Set the runtime to Node, the build command to something like npm ci && npm run build, and the start command to npm start. Add your environment variables in the dashboard. Render builds the service and gives you a public onrender.com URL.",
      "If you need a database, Render can provision a managed PostgreSQL instance. Copy its internal connection string into your service's DATABASE_URL, which keeps the traffic on Render's private network. Run migrations as part of your build or as a pre-deploy command, so the schema is always in sync with the code.",
      "Add a lightweight /health endpoint that returns 200 and point Render's health check at it. Render uses it to decide whether a deploy succeeded, which gives you zero-downtime deploys when it's set up correctly. Turn on auto-deploy for your main branch so every merge ships automatically.",
      "Keep in mind that free instances spin down after inactivity, so the first request after a quiet period can take a while. That's fine for demos and portfolio projects. For anything users depend on, a paid instance is worth it. Check the logs tab whenever something looks wrong. Nine times out of ten, the answer is a missing environment variable.",
    ],
  },
  "tailwind-tips": {
    slug: "tailwind-tips",
    readTime: "3 min read",
    category: "UI",
    body: [
      "I've used Tailwind CSS on almost every project for the last few years, including this portfolio. Beyond the basics, a handful of lesser-known features have made my styles cleaner and my components easier to maintain.",
      "First, use group and peer for state-driven styling without JavaScript. Put group on a card and group-hover:text-lime on its title, and the title reacts when the whole card is hovered. That's exactly how the blog cards on this site work. peer does the same for siblings, which is perfect for styling a label based on a checkbox's checked or invalid state.",
      "Arbitrary values and properties are your escape hatch. Classes like grid-cols-[1.5fr_1fr_1fr], aspect-[16/9] or bg-white/[0.03] let you hit exact values without leaving your markup. Use them sparingly, though. If you repeat the same arbitrary value three times, it probably belongs in your theme.",
      "In Tailwind v4, theming moved into CSS. You define tokens with @theme, for example --color-lime or --color-ink, and they become utilities like bg-lime and text-ink automatically. It keeps your design tokens in one place and makes them available as plain CSS variables for anything Tailwind doesn't cover.",
      "Lean on the less-famous variants. focus-visible: gives keyboard users clear focus rings without showing them on mouse clicks. motion-reduce: and motion-safe: let you respect reduced-motion preferences. aria-expanded: and data-[state=open]: style components based on their accessibility or library state instead of extra class toggling.",
      "Avoid class-string chaos in components. For variants, build classes from a small map or use a helper like clsx with tailwind-merge so conflicting classes resolve predictably. And never build class names dynamically with string concatenation like 'text-' + color, because Tailwind can't detect them at build time.",
      "Finally, install the official Prettier plugin for Tailwind so class order is sorted automatically. It sounds minor, but consistent ordering makes reviewing diffs much faster. Small habits like these are what keep a utility-first codebase pleasant to work in a year later.",
    ],
  },
};
