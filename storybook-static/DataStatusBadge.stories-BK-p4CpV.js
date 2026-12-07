import{j as c}from"./jsx-runtime-D_zvdyIk.js";import{r as y}from"./iframe-yps7osoa.js";import{S as A,D as O}from"./DataStatusBadge-DfanKI_X.js";import{M as j}from"./index-DakcX__D.js";import"./preload-helper-Dp1pzeXC.js";import"./index-DV5BqQGn.js";import"./index-fr00_cbt.js";import"./index-CMgQ-4At.js";import"./proxy-DsjMRdjv.js";const{expect:a,userEvent:k,waitFor:v,within:n}=__STORYBOOK_MODULE_TEST__,F=({steps:t})=>{const[e,s]=y.useState(0);return y.useEffect(()=>{if(e>=t.length-1)return;const _=setTimeout(()=>s(e+1),300);return()=>clearTimeout(_)},[e,t.length]),c.jsx(O,{dataState:t[e],onRetry:()=>s(0)})},u=t=>t.closest("[data-badge-id]"),l={status:"loading",requestedAt:Date.now()-A},z={title:"Components/DataStatusBadge",component:F,parameters:{layout:"fullscreen"},decorators:[t=>c.jsx(j,{reducedMotion:"user",children:c.jsx(t,{})})]},r={args:{steps:[l]},play:async()=>{const t=n(document.body);await a(await t.findByText(/still loading/i)).toBeInTheDocument()}},d={args:{steps:[{status:"loading"},{status:"error"}]},play:async()=>{const t=n(document.body);await a(await t.findByText(/couldn't load the latest data/i)).toBeInTheDocument(),await a(t.getByRole("button",{name:/try again/i})).toBeInTheDocument()}},o={args:{steps:[l,l,{status:"success"}]},play:async()=>{const t=n(document.body),e=u(await t.findByText(/up to date/i)),s=u(t.getByText(/still loading/i));await a(s.querySelector("[data-stale]")).toHaveAttribute("data-stale","true"),await k.click(n(s).getByRole("button",{name:/dismiss notification/i})),await v(()=>a(t.queryByText(/still loading/i)).not.toBeInTheDocument()),await a(e).toBeInTheDocument()}},i={args:{steps:[{status:"loading"},{status:"error"},{status:"loading"},{status:"success"}]},play:async()=>{const t=n(document.body);await t.findByText(/up to date/i);const e=u(t.getByText(/couldn't load the latest data/i));await a(n(e).queryByRole("button",{name:/try again/i})).not.toBeInTheDocument()}};var p,m,g;r.parameters={...r.parameters,docs:{...(p=r.parameters)==null?void 0:p.docs,source:{originalSource:`{
  args: {
    steps: [slowRequest]
  },
  play: async () => {
    const body = within(document.body);
    await expect(await body.findByText(/still loading/i)).toBeInTheDocument();
  }
}`,...(g=(m=r.parameters)==null?void 0:m.docs)==null?void 0:g.source}}};var B,w,b;d.parameters={...d.parameters,docs:{...(B=d.parameters)==null?void 0:B.docs,source:{originalSource:`{
  args: {
    steps: [
    // Without \`requestedAt\` the request counts as just started
    {
      status: "loading"
    }, {
      status: "error"
    }]
  },
  play: async () => {
    const body = within(document.body);
    await expect(await body.findByText(/couldn't load the latest data/i)).toBeInTheDocument();
    await expect(body.getByRole("button", {
      name: /try again/i
    })).toBeInTheDocument();
  }
}`,...(b=(w=d.parameters)==null?void 0:w.docs)==null?void 0:b.source}}};var h,T,x,f,S;o.parameters={...o.parameters,docs:{...(h=o.parameters)==null?void 0:h.docs,source:{originalSource:`{
  args: {
    steps: [slowRequest, slowRequest, {
      status: "success"
    }]
  },
  play: async () => {
    const body = within(document.body);
    const updatedBadge = getBadge(await body.findByText(/up to date/i));
    const slowBadge = getBadge(body.getByText(/still loading/i));
    await expect(slowBadge.querySelector("[data-stale]")).toHaveAttribute("data-stale", "true");
    await userEvent.click(within(slowBadge).getByRole("button", {
      name: /dismiss notification/i
    }));
    // Waits for the exit animation
    await waitFor(() => expect(body.queryByText(/still loading/i)).not.toBeInTheDocument());
    await expect(updatedBadge).toBeInTheDocument();
  }
}`,...(x=(T=o.parameters)==null?void 0:T.docs)==null?void 0:x.source},description:{story:`The previous badge stays stacked above the new one, dimmed, until it
dismisses itself. Dismissing it keeps the new badge in place.`,...(S=(f=o.parameters)==null?void 0:f.docs)==null?void 0:S.description}}};var D,q,R,I,E;i.parameters={...i.parameters,docs:{...(D=i.parameters)==null?void 0:D.docs,source:{originalSource:`{
  args: {
    steps: [
    // Without \`requestedAt\` the request counts as just started
    {
      status: "loading"
    }, {
      status: "error"
    }, {
      status: "loading"
    }, {
      status: "success"
    }]
  },
  play: async () => {
    const body = within(document.body);
    await body.findByText(/up to date/i);
    const errorBadge = getBadge(body.getByText(/couldn't load the latest data/i));

    // Only the current error can be retried
    await expect(within(errorBadge).queryByRole("button", {
      name: /try again/i
    })).not.toBeInTheDocument();
  }
}`,...(R=(q=i.parameters)==null?void 0:q.docs)==null?void 0:R.source},description:{story:'"Try again" marks the error as stale, and the result stacks below it',...(E=(I=i.parameters)==null?void 0:I.docs)==null?void 0:E.description}}};const G=["Slow","RequestFailed","UpdatedAfterBeingSlow","UpdatedAfterFailing"];export{d as RequestFailed,r as Slow,o as UpdatedAfterBeingSlow,i as UpdatedAfterFailing,G as __namedExportsOrder,z as default};
