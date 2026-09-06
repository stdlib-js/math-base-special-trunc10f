"use strict";var v=function(r,e){return function(){try{return e||r((e={exports:{}}).exports,e),e.exports}catch(i){throw (e=0, i)}};};var t=v(function(m,f){
var n=require('@stdlib/math-base-assert-is-nanf/dist'),s=require('@stdlib/math-base-assert-is-infinitef/dist'),q=require('@stdlib/math-base-special-floorf/dist'),o=require('@stdlib/math-base-special-log10f/dist'),c=require('@stdlib/math-base-special-absf/dist'),p=require('@stdlib/math-base-special-pow/dist'),u=require('@stdlib/number-float64-base-to-float32/dist');function l(r){var e,i,a;return r=u(r),n(r)||s(r)||r===0?r:(e=c(r),i=q(o(e)),a=u(p(10,i)),r<0?u(-a):a)}f.exports=l
});var b=t();module.exports=b;
/** @license Apache-2.0 */
//# sourceMappingURL=index.js.map
