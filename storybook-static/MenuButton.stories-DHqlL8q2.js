import{j as s}from"./jsx-runtime-D_zvdyIk.js";import{M as u}from"./MenuButton-5zd67_bC.js";import{M as c}from"./index-DakcX__D.js";import"./iframe-yps7osoa.js";import"./preload-helper-Dp1pzeXC.js";import"./use-reduced-motion-BcJsGgO8.js";import"./proxy-DsjMRdjv.js";const{expect:p,userEvent:g,within:m}=__STORYBOOK_MODULE_TEST__,{useArgs:l}=__STORYBOOK_MODULE_PREVIEW_API__,E={title:"Components/NavigationBar/Mobile/MenuButton",component:u,parameters:{layout:"centered"},argTypes:{isOpen:{control:"boolean"},onToggle:{action:"onToggle"}},args:{isOpen:!1,onToggle:()=>{}},tags:["autodocs"],play:async({canvasElement:n})=>{const o=m(n).getByRole("button",{name:/menu/i});p(o).toBeInTheDocument(),await g.click(o)}},e={render:()=>{const[{isOpen:n},t]=l(),o=()=>t({isOpen:!n});return s.jsx(c,{reducedMotion:"user",children:s.jsx(u,{isOpen:n,onToggle:o})})}};var r,a,i;e.parameters={...e.parameters,docs:{...(r=e.parameters)==null?void 0:r.docs,source:{originalSource:`{
  render: () => {
    const [{
      isOpen
    }, updateArgs] = useArgs();
    const onToggle = () => updateArgs({
      isOpen: !isOpen
    });
    return <MotionConfig reducedMotion="user">
        <MenuButton isOpen={isOpen} onToggle={onToggle} />
      </MotionConfig>;
  }
}`,...(i=(a=e.parameters)==null?void 0:a.docs)==null?void 0:i.source}}};const x=["MenuButtonMobile"];export{e as MenuButtonMobile,x as __namedExportsOrder,E as default};
