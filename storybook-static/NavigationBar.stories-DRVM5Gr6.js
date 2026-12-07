import{j as r}from"./jsx-runtime-D_zvdyIk.js";import{N as E}from"./NavigationBar-CIwAxUFv.js";import{c as h,d as y}from"./iframe-yps7osoa.js";import{w as R}from"./withRouter-s0V8lJ_G.js";import"./Menu-DZ8u5Uml.js";import"./index-Cwo9Uvd6.js";import"./proxy-DsjMRdjv.js";import"./useScreenType-BinDVRsC.js";import"./MenuMobile-IFtY4rMW.js";import"./MenuButton-5zd67_bC.js";import"./use-reduced-motion-BcJsGgO8.js";import"./index-CMgQ-4At.js";import"./preload-helper-Dp1pzeXC.js";const{expect:s,userEvent:c,within:B}=__STORYBOOK_MODULE_TEST__,K={title:"Components/NavigationBar/NavigationBar",component:E,tags:["autodocs"],decorators:[R],parameters:{layout:"fullscreen"},play:async({canvasElement:a})=>{const t=B(a).getByRole("link",{name:/technology/i});await s(t).toBeInTheDocument(),await c.click(t)}},e={globals:{viewport:{value:y.mobile,isRotated:!1}},parameters:{chromatic:{viewports:[h.mobile]}},decorators:[a=>r.jsx("div",{style:{padding:"24px"},children:r.jsx(a,{})})],play:async({canvasElement:a})=>{const i=B(a),t=i.getByRole("button",{name:/open menu/i});await c.click(t);const f=i.getByRole("link",{name:/technology/i});await s(t.ariaExpanded).toBe("true"),await c.click(f),await s(t.ariaExpanded).toBe("false")}},x=a=>r.jsx("div",{style:{display:"flex",justifyContent:"flex-end"},children:r.jsx(a,{})}),o={globals:{viewport:{value:y.tablet,isRotated:!1}},parameters:{chromatic:{viewports:[h.tablet]}},decorators:[x]},n={decorators:[x]};var l,p,m;e.parameters={...e.parameters,docs:{...(l=e.parameters)==null?void 0:l.docs,source:{originalSource:`{
  globals: {
    viewport: {
      value: defaultViewport.mobile,
      isRotated: false
    }
  },
  parameters: {
    chromatic: {
      viewports: [chromaticViewport.mobile]
    }
  },
  decorators: [Story => <div style={{
    padding: "24px"
  }}>
        <Story />
      </div>],
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByRole("button", {
      name: /open menu/i
    });
    await userEvent.click(button);
    const anchorElement = canvas.getByRole("link", {
      name: /technology/i
    });
    await expect(button.ariaExpanded).toBe("true");
    await userEvent.click(anchorElement);
    await expect(button.ariaExpanded).toBe("false");
  }
}`,...(m=(p=e.parameters)==null?void 0:p.docs)==null?void 0:m.source}}};var d,u,v;o.parameters={...o.parameters,docs:{...(d=o.parameters)==null?void 0:d.docs,source:{originalSource:`{
  globals: {
    viewport: {
      value: defaultViewport.tablet,
      isRotated: false
    }
  },
  parameters: {
    chromatic: {
      viewports: [chromaticViewport.tablet]
    }
  },
  decorators: [withWrapper]
}`,...(v=(u=o.parameters)==null?void 0:u.docs)==null?void 0:v.source}}};var w,g,b;n.parameters={...n.parameters,docs:{...(w=n.parameters)==null?void 0:w.docs,source:{originalSource:`{
  decorators: [withWrapper]
}`,...(b=(g=n.parameters)==null?void 0:g.docs)==null?void 0:b.source}}};const L=["NavigationBarOnMobile","NavigationBarOnTablet","NavigationBarDesktop"];export{n as NavigationBarDesktop,e as NavigationBarOnMobile,o as NavigationBarOnTablet,L as __namedExportsOrder,K as default};
