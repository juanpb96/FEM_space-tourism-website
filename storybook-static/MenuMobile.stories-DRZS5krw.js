import{j as o}from"./jsx-runtime-D_zvdyIk.js";import{M as s}from"./MenuMobile-IFtY4rMW.js";import{w as d}from"./withRouter-s0V8lJ_G.js";import{c as w,d as v}from"./iframe-yps7osoa.js";import"./index-Cwo9Uvd6.js";import"./MenuButton-5zd67_bC.js";import"./use-reduced-motion-BcJsGgO8.js";import"./proxy-DsjMRdjv.js";import"./index-CMgQ-4At.js";import"./preload-helper-Dp1pzeXC.js";const{useArgs:y}=__STORYBOOK_MODULE_PREVIEW_API__,{expect:n,fn:f,userEvent:r,waitFor:g,within:B}=__STORYBOOK_MODULE_TEST__,M={title:"Components/NavigationBar/Mobile/MenuMobile",component:s,decorators:[t=>o.jsx("div",{style:{padding:"24px"},children:o.jsx(t,{})}),d],tags:["autodocs"],globals:{viewport:{value:v.mobile,isRotated:!1}},parameters:{layout:"fullscreen",chromatic:{viewports:[w.mobile]}},args:{isOpen:!1,onToggle:f()},render:function(e){const[{isOpen:i},u]=y(),p=()=>u({isOpen:!i});return o.jsx(s,{...e,isOpen:i,onToggle:p})}},a={play:async({canvasElement:t})=>{const e=B(t);await n(e.queryByRole("link")).not.toBeInTheDocument(),await r.click(e.getByRole("button",{name:/open menu/i})),await n(await e.findByRole("link",{name:/crew/i})).toBeInTheDocument(),await r.click(e.getByRole("button",{name:/close menu/i})),await n(await e.findByRole("button",{name:/open menu/i})).toHaveAttribute("aria-expanded","false"),await g(()=>n(e.queryAllByRole("link")).toHaveLength(0),{timeout:2e3})}};var c,l,m;a.parameters={...a.parameters,docs:{...(c=a.parameters)==null?void 0:c.docs,source:{originalSource:`{
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.queryByRole("link")).not.toBeInTheDocument();
    await userEvent.click(canvas.getByRole("button", {
      name: /open menu/i
    }));
    await expect(await canvas.findByRole("link", {
      name: /crew/i
    })).toBeInTheDocument();
    await userEvent.click(canvas.getByRole("button", {
      name: /close menu/i
    }));
    await expect(await canvas.findByRole("button", {
      name: /open menu/i
    })).toHaveAttribute("aria-expanded", "false");
    // The links stay in the document until the exit animation ends. Waiting
    // for it avoids snapshots of the menu half closed
    await waitFor(() => expect(canvas.queryAllByRole("link")).toHaveLength(0), {
      timeout: 2000
    });
  }
}`,...(m=(l=a.parameters)==null?void 0:l.docs)==null?void 0:m.source}}};const A=["Default"];export{a as Default,A as __namedExportsOrder,M as default};
