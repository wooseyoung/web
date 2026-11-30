/* CSS 변수에 넣는 그림 주소는 css/ 폴더 기준으로 풀려서, 문서 기준 절대 주소로 바꿔 넣어요 */
function cssUrl(u){ return `url('${new URL(u,location.href).href.replace(/'/g,'%27')}')` }   /* style="…" 안에도 들어가니 작은따옴표로 */
/* ===== 기본 ===== */
const IMG={harp:"img/232b7c6dcfeb.webp",jhd0:"img/a82b368ac78d.webp",jhd1:"img/1cd9c2942c61.webp",jhd2:"img/a82b368ac78d.webp",jhd3:"img/1cd9c2942c61.webp",k11bg:"img/02bc3f298d42.webp",k13bg:"img/dbe75b092c3b.webp",gsleep:"img/6a5493e2d9a8.webp",jchest:"img/2dc3e285d2fa.webp",door9o:"img/3be74e117f43.webp",jd0:"img/f4ff31002e25.webp",jd1:"img/e58ae7f4e23c.webp",jd2:"img/f4ff31002e25.webp",jd3:"img/e58ae7f4e23c.webp",st2:"img/ceeecdda8874.webp",hen12:"img/b0bbe666f624.webp",eggbk:"img/5b28e14de047.webp",egg1:"img/5edfcc807cd1.webp",mk1:"img/5aa23dd1ba24.webp",mk2:"img/2a7ba5a8940d.webp",mk3:"img/0865857a5fb3.webp",mkhg:"img/22d2c6dfd08b.webp",fn1bg:"img/084ffbcf2984.webp",fn1c0:"img/6d8d81f4817f.webp",fn1c1:"img/1683578933d4.webp",fn1c2:"img/262fab22f0be.webp",fn1fist:"img/8288091a6cf2.webp",fn1c3:"img/abc4929f6b0f.webp",fn2bg:"img/6ebbe2d4ab54.webp",fn2c0:"img/4d6532a72d0b.webp",fn2c1:"img/4c890104d135.webp",fn2c2:"img/cc0ad15932b3.webp",fn2c3:"img/3aaaefb24613.webp",fn3bg:"img/f9aa8e724a4b.webp",fn3c0:"img/e94e00dfc43b.webp",fn3c1:"img/60eeebdbdafa.webp",fn3c2:"img/16ce0a0a3746.webp",fn3c3:"img/fe042530f9e9.webp",fn4bg:"img/71d6bca6f983.webp",fn4c0:"img/8a250fbe5ac0.webp",fn4c1:"img/625740c5081e.webp",fn4c2:"img/6e84f7490070.webp",fn4c3:"img/8245fd2b4a47.webp",fnp0:"img/3e60fa25f035.webp",fnp1:"img/cf5315081cf8.webp",fnp11:"data:image/webp;base64,UklGRnQHAABXRUJQVlA4WAoAAAAQAAAAWQAAJwAAQUxQSAcEAAABoLZtkyHJHlF1r23btm3b3k/Htm3btm3btrG7xxh2ZWbEG5FVH6bdHRETEJTNRLLe8J1n3XrfA3dfuKlJIiififoNJ5344Ie7KmprQ1O968FlDctEslGTSWc988P/hpxz1lpTE369V8MykGzaYtaNb+2pZThHjgAGhSF/syVRYonmbWbe/WWVxrEXgYgAADOsiZ5pUUqJVh2m3/9ljcaRiqhKRgDMliuPTpZM285THv4hpXGkoiqqqlmBQ32kRDr0mPjI16GPVEREvWZMIwIAxn/UogTa9hr/6A82irxAIJp1VqF+tajoug6/9jPrYy8MiIjmzUQfjS+uDv3HPrzLRhEAhmhumgYAU+ifDYq43YCxl7/zL4GJAYWIaJ4EgLV8Q72i6Tfh/Nf+qCYQMUMya84iAgBs3E9rE8XRe8r8p3fVWLKOiAHJNh8CYWNSNwfF2GXi4vt3kThnrHPMDMlW88I2DFMvTE8UrOmw+Vd/ETKcM9Y5RwRIIbwIO+fCvx+cHRS6zfgDn/yNGM45R+SICAwgN+9V1XsPJhaxf7192OCgsM1HLDjjjd8MsSMmJmJi5vz4ugJm8bFUfnn/ftOCgjaduOzEp76vIhARwGAQp0V2qqKqCmYWH8fyz8f3HTi/X1DQTlvPfH1XLRREDKTjtMhBRAXM8HEs/3/59Embp/QICtpy46F3/s9RHKkAInXAYACM9OlUVMDEPvYVXz136uaZ/YMCT9x51R6No8gDEBFkzQxOAxYRCDnjfIw/Xz9zw8zByaDAyUVHvfC3RiqAZM4GYIAZdckay3Gsf7xy+vLRjYKCD910zgcV4kUgIqJ5YDAYEJA1jjVyu185d9GIpkHhZx7w4DfVpAKIqKpKlpkACJMJUyTe/vPxw8fPGtoyKPzozae/ucc4ZmaRdJoHIRemLMVRzQ8vXLbP2D7NgiKceswT31cREYEhIqLp0yGtgKwxVrxWfPXA8RMGdmwcFOXmF/8xQuSIGYCIphfNIAKyxpJG4Z+vXX/AyJ4tgyJNLP3QkCNHjLqSharWEZA1VmKf+ubh08f079QkKOLHwpQjZkYuoiKiCmesxL7i01uOG9qtVVDc6ypDw8yMnNSrwBknsa94+8b9B3ZoHhT9VVEN5SSq3iuccRpHf795+bju7ZoEpfhkFDIzMkFEVUHOIY7jqjcvH9+5VVCqT1CK6jCDGSJgspajOKZfnrt4YocWQQlf72ozMIOdMc7HsfzxxhUHjGzdLCjtHf9XhQQmwJkwdBr7/9678ehJrZo2DEq+8f2uylgikzIOUfVn9506p3mThomgLDZ/oZbCsDYF/8dLl69u2qhBMiifzS75okZR/e558xrWTwZltsH8A084fkv9ZCIoswBWUDggRgMAAPAQAJ0BKloAKAA+VSSLRSOiIRuNjmQ4BUS0AGUcxv9g1bE0O6f3R8G70FYr8q717zAfsL64voA86DqAOfP9jT93PSdaINwByG7EAQCaIUsOuBTiKZvSvES0jmnG//9w86jbwzP+XFUgFC9fO+LW/75cdfOW/3EZY+R+Xqdy+yY2EETqH38EY/+kFc0GM9jMAAD+/qU2kf//IO4C/g7H5xk79GZmleK4VY9by926yzwpU9e7BncyYFJVZWhZCUNON8VHqhHRs5/hjn/l4cBqAy8fx7sL/32rbercu2haLgWpQPpFm92cwlnq+sYgAbaAKtsuKcox07Jh0uZBNfKiIJEO34YJtfrzeS8jSCZHgR3rXg8j+otx59LWzBZJj2o8hPp+fb+D04ROiF33yHtFLUI6364yLiyAXECJYKXCtA2FOOu5p/h8b+de+WRb5DboxTXbuhVHQM0wnqcjVkaMMvg/4IxUFoYfagXn85kzzPRdHqQ7un7c6lOsidWz6YuRdMaT4dmVrVbf/rNP6xXXD33fxjzFFStQKpT/i1MlTQfd0Pvzvfs0HhhWLYjhBhATLRUELQWLsdLjZkb/oL2ryGgjzcWx61In1sACtFKDrg6pG1ZG2s5iInqd0AWPhzvW5c1qHoW2v+P9g10TuTLb7iQevdKDkpGVdPc0oREKeQYtHU1Ih6NUMgUwLEdNVaB9Zs1l7+ltpvP9JB2b7dN7n/5hADXu6YwDMDuXp1ITkgxIiMmOM6zNmm1cp5ugvwMqDV/xqrsZi/U1RdAxZ5OAb2ov6FuKEmRI4wZx7aNXEEFgenLYt+Ye3323fbbJq4PdXzTDqfLZhleKQlegTCPx5i1DFt6oBUmK9sv/0gAdd60lMTR5Wnx6efJJBMlvLfRloo830t/MK//6Yr/9Lff/9KYVng0PJfQsqO4ylKpG1QBSE8JaKHgjk/RmsZ0xHh8rDQRteyDuYiOtAVUO1jnyvLKBg6smhe3diMwK3vK2q/j4V+XsRP9o8xDWwTr4o/b3vN9UMR0TMbvHlpknr0wKsVP59R/5Meu3h70Yt6MekpHTySgTZBVyvLFQPKtPWX2rf//d4m45hsBYV+tKvCqXkRyIwAAAAAA=",k7:'img/7280d44d7fbf.webp',k8egg:'img/c8fb0d663eca.webp',k5castle:"img/9f6e938617be.webp",k5cl0:"img/9a8a32a6f3b7.webp",k5cl1:"img/1622ecd2b2c6.webp",k5cl2:"img/a65296092eee.webp",k5cl3:"img/81df592d15e1.webp",k5sky:"img/c7012432f535.webp",jsoil0:"img/fb372eac3962.webp",jsoil1:"img/0442a08d5b50.webp",jsoil2:"img/ae63e78deddf.webp",jsoil3:"img/4b907364a27f.webp",jbean:"img/8eb95e3f036b.webp",jtrowel:"img/017a6dd35528.webp",jcan:"img/f8123e9ded9f.webp",jcanp:"img/b11057837021.webp",jst1:"img/f6000e07404e.webp",jst2:"img/6885d5810d2b.webp",jst3:"img/11e874a68cd2.webp",jst4:"img/fdae49086583.webp",jskym:"img/7fefdd6106ee.png",k2bg:"img/ea9c794f96a4.webp",k2bag:"img/fe592baf569b.webp",k1bg:"img/d5c947cfa44d.webp",k1beans:"img/a80f59fae98f.webp",bg9d:"img/ccfbaadf980d.webp",bg10d:"img/563ca4fa9026.webp",boatrow:"img/bf5ecfbaae70.webp",gL:"img/562a2e3e0545.webp",gR:"img/cfaca3d3de9a.webp",mapF:"img/c1262ee07287.webp",krock_1:"img/4d8211ec0703.webp",krock_2:"img/e5cd0bff4147.webp",krock_3:"img/70d8c9632024.webp",grise_1:"img/aa9ecdfee92a.webp",grise_2:"img/58fa8050656c.webp",glook_1:"img/c8058f330b49.webp",bread_1:"img/728f686edceb.webp",bread_2:"img/fb74e608abd4.webp",bread_3:"img/0fa1e76047a9.webp",bread_4:"img/7d6018a2c3fb.webp",bread_5:"img/491c89ee1937.webp",bread_6:"img/26aaec46dd31.webp",bg18:"img/b83700563f44.webp",kwalk_4:"img/d44dc3bd02e0.webp",kwalk_3:"img/24581c4f35d7.webp",kwalk_2:"img/c97dbeda1a7a.webp",kwalk_1:"img/ce6048827ce6.webp",wstand_1:"img/89fca811defe.webp",wwalk_4:"img/9e8cbdef05bd.webp",wwalk_3:"img/022cd879d2aa.webp",wwalk_2:"img/c2d406d90c56.webp",wwalk_1:"img/a80c8b52fb29.webp",hpoint_1:"img/09f15830f1e1.webp",hpoint_2:"img/74aabb055d54.webp",hboard_1:"img/af516aea3bd3.webp",hboard_2:"img/fa0a97c9b5d7.webp",hboard_3:"img/d69cc04e80e2.webp",gboard_1:"img/4d3b423f4f15.webp",gboard_2:"img/261ff3dea8b7.webp",gboard_3:"img/8007c13c8f23.webp",kboard_1:"img/6bc675f5973b.webp",kboard_2:"img/dd0877d7d551.webp",kboard_3:"img/e2eb1320ffec.webp",bg8n:"img/05e2be7d8ecd.webp",occ15:"img/437fae908a6e.webp",hwalk_1:"img/a04d8e07e27f.webp",hwalk_2:"img/cf82a55e2948.webp",hwalk_3:"img/1232773ccfc4.webp",hwalk_4:"img/2f0ee34fd439.webp",gwalk_1:"img/c7058360832a.webp",gwalk_2:"img/4832ff2111f2.webp",gwalk_3:"img/1d4dc9997319.webp",gwalk_4:"img/e1ee3eb70b61.webp",hrun_1:"img/42c55b055c26.webp",hrun_2:"img/39c5ccd44f50.webp",hrun_3:"img/3c4148790825.webp",hrun_4:"img/22256659bceb.webp",grun_1:"img/3bf0c8755699.webp",grun_2:"img/5eec0eb0691b.webp",grun_3:"img/f349d91aa7a3.webp",grun_4:"img/d098b6a4346b.webp",heat_1:"img/86bbef5a2d68.webp",heat_2:"img/6e02749f48fc.webp",geat_1:"img/94a7ffcc6f2b.webp",geat_2:"img/36181872079f.webp",hreach_1:"img/89fa551605d4.webp",hreach_2:"img/c23a9125db67.webp",gkey_1:"img/6b49dfe74250.webp",gkey_2:"img/b6469987c50e.webp",gkey_3:"img/4744be74519c.webp",gkey_4:"img/bc523708e86b.webp",gland_1:"img/f309e2270fef.webp",gland_2:"img/d4f10a569dc1.webp",sky16:"img/f076e07fc329.webp",bg17:"img/8bf1533f671c.webp",bg16:"img/624e62c39917.webp",boat16:"img/70fd56a03297.webp",key:"img/6ac47ac68ff1.webp",cageopen:"img/fbfe0f17ca3a.webp",dopen15:"img/59e8f51a1b02.webp",wpush1:"img/5da0b057f5f1.webp",wpush2:"img/2892bb6ac86c.webp",wpush3:"img/7349823ae38b.webp",gpush1:"img/69f7b08a69da.webp",gpush2:"img/f08fa35b563c.webp",gpush3:"img/bb684792a161.webp",bg15:"img/e77f31cd0e07.webp",door15:"img/60da1ecc835d.webp",patch15:"img/cadb850b5ab7.webp",coverH:"img/a92ecf56afc1.webp",bg14:"img/42c7d61997ed.webp",brL14:"img/13e3ee1911c9.webp",brR14:"img/ada4aed2630b.webp",bg12:"img/4d435d107a3f.webp",stump:"img/607a84098ebe.webp",map:"img/c326de035bad.webp",bell:"img/848db8ef51ac.webp",bg11:"img/11af81d13783.webp",h10:"img/29d08e67d96e.webp",g10:"img/99021304665a.webp",rip1:"img/3007844c0885.webp",rip2:"img/513c540e0a2c.webp",st1:"img/e038ae32c8f8.webp",st2:"img/4226bb3e5972.webp",st3:"img/a7efda4902bd.webp",lf1:"img/f91c998d331a.webp",lf2:"img/f44d0270d07d.webp",lf3:"img/3c934bc6b5e8.webp",sun1:"img/83bc2c3a1151.webp",sun2:"img/74a0d86d70f3.webp",bg9:"img/4f0eb46130ec.webp",bg10:"img/c7f5fa7073b6.webp",bg7b:"img/3bd9b61cc8e6.webp",shutL:"img/009ca771d965.webp",shutR:"img/1f0694dc6ea3.webp",shutOL:"img/057ecb1d43f1.webp",shutOR:"img/4688d84d6aee.webp",cagehansel:"img/a3042feabb98.webp",bg6:"img/f579824f99dd.webp",cage:"img/ad0cfcf8e892.webp",b_map:"img/f152ca568d19.webp",b_crouch:"img/72cc935cfdb8.webp",b_flowers:"img/d03ff58c0eae.webp",g_bouquet:"img/b4582c3529dc.webp",g_basket2:"img/0a7429f1026a.webp",logs:"img/163b1b056d47.webp",bg5:"img/fda51a853a93.webp",tablefg:"img/781d25f8160f.webp",door5:"img/7e019e16341f.webp",flame:"img/81a40e302cd0.webp",bread:"img/0689a8eee48b.webp",dooropen:"img/de0e721603df.webp",fpL:"img/82e477547873.webp",fpR:"img/4eef285fce08.webp",door:"img/9b3dc3d30cd3.webp",cookie:"img/76b914605eb0.webp",bg4:"img/0570c5a20ab5.webp",b_run:"img/aba968bb3970.webp",ft1:"img/bcaaefc8c7e8.webp",ft2:"img/5d65d22443fa.webp",ft3:"img/09a2b4e84861.webp",ft4:"img/a348487f04aa.webp",ft5:"img/0bda50d38826.png",ft6:"img/8cc7ad848c47.png",ft7:"img/9742a8e50311.png",ft8:"img/dc2b61a56ff9.png",ft9:"img/7217e93abe4e.png",ft10:"img/81b13ef363e1.png",ft11:"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADkAAAAbCAYAAADGfCe4AAAG10lEQVR42u2XWWxcZxXH/3edmTurPZsz490eu8gWTurYxk1iEgeZQKq0UVIUoOpDKBEENZVAFZSKJypIhRAikKKoQVURUipI1OLgkAbjxnWInan3eIt3j+1Z4vGsvsvMnXsvL1WfiEDEdeqK836+c376zvn/v4/Apygm/D2nZVUGRdGR2oaWK5t1LvGogHpvvHvW5XS6CYJaVtTcDi3LP9/9j79jduYe8u1u+B6r0Vwlxef3th174WFrUY8C8PVfnD3cf7tvLwNyd1m5d7+BJfYiy6P7egeWFxcQDQYRDa4S9vz8xmeOHnP+qf2v1x6mHvkoIE+/9KMO+w53O5+RuwiWHlc1DWaLBQ67C2bOBJvVCkIjsTI7i8WJke+Fpj/0r475h8fff08ITg5e3jbjKsbn3wgFglWc1TSnZXM7xXhi18TwEKSsCG+xFyTJwO10Yj0Wg5LlMTM0hMjCPDweJ1yVdWh9/iXiUwO5MtCprUyPQtjIQG81IZejUeIrAcdxkMQMdJwRBjOHeCQJjVTB6Lm0zqCPKzlVIAnNN+L3U/f8d+AwaWBzG+AYApNzETQeeQ7NJ079V/3TnxRcNhU+efmXP/79737yIpx5ekxPLMPoMCOZUFFbXwuDyQgFDOQsULWzAoVF5SisrEQ4nNbzvNxLsHRAEnjD6Pjss6Ik2ywmBjlJgFHHIZcVMTPsf/TCU2fODI719aDc44KJY0FzFjTvP4A9XzyA5j2Po7ikEBqfQ0bgwWcSmPCPQM3JKKksofRmq5hKZq5bXI4bVpvDX+wr51hGXxkKhCBKMhSKRc0T+/H6xQuJV1/71Z0tHdfk2uLh9Hrk+2tLY60dF98Eo8ggqCx2FJWh5chReMorQNAUCEpBLiUgx0sAqyKd5jE+MI7gehg2ewF2Nh8Em+c97i6t+tgrpwZ7fhgYu3t2PbgKp8cDX33DuZKaxhe3dCfb3/pt9ua1q4zLqoPHYcHs2CRSsQS+dvKb2N3aCoqzAiCRkyRAA6ApoI0MFFGGpgKkTsVkXz86rn2A1iPHUbtvf4PR5unfjN42xUL48ERovO8mI8bDSMfjGLwzArPdjFM/OIOGQ18BabRAlrJQszJoPQvGpAelN0BTGCiqHgRrAGVzoeJzVSgsdCKnitgswI+FZ+h25ykplTgpy1LRRjLtNJjMgweefvYL/yl59L23tbWFCVy7+GtshJdh1lEoLfeiYv9e7Gysh7WqBEpMgpJRQepZACTUjAKSUECyDECz0OcZBjRZrF/uG0QwMI/1SBTKxPym6gPt77r6s+n+7pdTKwsQeR62/HzkeTxNgbGe+8W1+1z/1uOiK69evfDaKzfeOg+3yQiwNNpaW+Ctroa3vBi0Ix9akoeylgIYBhRFQcvIIBiA0LMgGQAkAel+GOOdg/Ury3MY7x2H2e5EKJqAt9Z9a1Mh58aHX85EA6gotmF+MgqLToa6EUd3+zvOByUF7n74SnxxCi115ZibWsDug4dQ9tWnAWhQYzFo0RS0j7adUHIACFCcHoSOhSZkIEajICAjMLeEK5f+DKvVjGJfCWbmIqhp2IdnTp/Zt6mQyQ1xHTnKnhBU8DINN2cHQbGwmKwP9sCMBEbToMoiZFmAwaQHKDoCPuYmdQwIHaApKkABBEEABAElEUMqfh83r3djfn4JzXua8HhzE3w1dVhaikDSWXH4uafmmp48VrnZdkYAwPvtl96GLB9UFcWgaRqseRayoe0496Ck0Fif+u5vfkrQQgp5ZiPKaqpRVF2F1EYWVpcN5jwTksE4WAMFMc0jBxl9Xf0Ix9YhiDIEUUNTyz60nfg6gsH15GowdumJw09995Py7P/ZQpYGurShzr/BAAksTSCdSiOVFsBwNFgdiZX5MCiGwkZShNFpgMgDKji4Sncg3+7Brpa2jqLPNzy5Fe/kh/bJ2PxQamls2BxZCcJo5xBdi2N1MQRREj+Cz8BRVIBSnw+aar6VX1jwRlProT9s5Wdg0x4DA12dpyRVoCVBEjZSvF6URcagZ62ikAuc+NZ3thTq//FZDeKzBJNNr74w8s9b56Ymp8HoTR/YCtznDh39xhV6O0PJ0vqXpfDC9fhqAIoqoPfym5idmcXq8n3YnO4WkS9sAUBs25sMDPcO97zzxzoiGUZ6bRVl1UWIRUV4fUUY8I/CVerD1EoKNc1f+jm5XSGDgYW6+bG7MBEqyr0OmGkGiiBBTKVR6HXAW+CA3WaBwWjIbdtxrd7VeCYeXDoXmhyFEE5ACfJgOD0WRxZA0CTWsqvI91bA6Sro2vbCkwjcO59cj3x7LRRh7O48hJbD2JCkZJ7Dddtst194bNeev/wL67ADUm/zoWwAAAAASUVORK5CYII=",fp0:"img/794f37a4876a.png",fp1:"img/f6f344d72e45.png",fp2:"img/6da3d2466abf.png",fp3:"img/44c6d7e1caa8.png",fp4:"img/19c4bfa3d43c.png",fp5:"img/0377bee204be.png",fp6:"img/56c73d66d35f.png",fp7:"img/2adfb62211c7.png",fp8:"img/092e6a0f08bd.png",fp9:"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACIAAAAkCAYAAADsHujfAAAHrklEQVR42u1YbYxeVRF+Zubce993t+1uP6lQLDXQKAuY0ig/CqSQiDGm/BAuEVCD1BQ1KYlFxF94MWoMCSamCZq1kIqBkr4KAX40wZC2oWqIbAgNWwXbIhWKtl263c/33ntmxh+7i2vZ7Qfll3GSN7nJuXfmOc8zZ87MC/yPGU37zbheFAWfYv3crQA4z3MpAC6KggtgekAqirXBAXJ3Koq1YRLQOQYtiomgRcH+n13OyMBE4JnXZ2LnjKhyd7ruuutk586dSkQ+5awoCtv49XxxV7Nxjal1OIU3/3X4+N5Hn312eGL3u+J3Ntx+eQa6Si1mCaf7jvX17+nt66unvp+KIWeiPxHR1q1b9YEHHkCR53NWNpv+0LZteueaNXM75s/dqGqbTH2tCC5PmwlfvmzFXx/qfb68Z/1t17KjcPebzPxaDvSZzgsWDy5dEf+2ZEmP7dq167SMUFEUNImYAPi378iXdiZpXrfLS6LqIQe1Gmm2MiI+Vo/HkAQayzqbRIR9x44ev6tjzrwFjSCbVfXTBh0FSEVCs5Ele4aOHVm/ubXj6JRvYCKxTjbO85z7+/tp7dq1AYBvWHfrogbzfXVV3R9V7zKjTXC7yiQK1EBEFkIgcmp4tLLR0ViYEDap6iqDjQZOhInJzSsYiEM3T8r7PhFhBiDWarX+i52so76SKV1f1rWZYiwJVJYaB44MJS8tTe2ZRpbcFNKURHj/aBmfSEyMUlzthsjEDnIDvDNN0pEI7E7CwMjJJHwAyLp16zpWLG5caSoLxoar1x596qmDlVTtFNnLjSxboXWlIc3+MDw8tnf+/INlPXThk41GaLvbQKX2pxOH/rmn+6KLGsTVThH+spl1AxSTIJGYdo+N2vZ3213toihQFIXPliN09+03X89J+Im6LSDH83F80X3ZsqOqg9mqOQ25rK7ax0eGbO8vWq3Xp/lIAZQAkOe5tFot/d43vvopuN8P8uUcaJA8/GVMy1//fMu2vZPv2FR+fABInufNjzXph3D6JoCRrJkODrfr26wx77Xe3t566r0716yZmy0/b3FXVzdiHeckWdZ2rav2yFA5XEr5SKv1HgDceePnzl/QtfBCl/rEob8PvN3atWskz3PZvn27ERFmAkIA/IYbbuhcuaT7Pk7k5jRJiIkPjI2Nbnzj1RNHll3a6Dqvq3s5GT4L5hXkWKbiKTkWMXPbVEeZ+F3ABtRwwIne2HvoyEs7duwop4Jt2LAh6e3tjdMBzCaN3HvHTZ/I5i26uoq6YmRwbOfDTzyxc9P6r63q7mx8HuzXq9GVQtQZY0zN4Q4zUxDIgzBHczO4q5EfqOrqR/P+qE/39wAA9GQ5ZgMy9ezTd3B+M9zKYl+CyTVEOqeOaqZWa1SXIKbRYFAwMYjZtVYGG7vGBgV+7uCL1a09+1qxmPDrs1XN6afGAVCe5ykA7bmgcy6T3EOMuwncMV5VkQW1qbJFCyBQVdWQIAgsFGslgmvIxOvSLdZmCcnH51+N5g/2Yag4Tfk+uaB5q9Wqenp6nDm7UQJ/t6orb1flCLGaqXJV1wR2dhgxgSbuWnIOYkESSAgcEiIJEpJGMpJlS9uz8zB7HSEAng4MLLRG8pWyqtzdazPr0FoZDqRByB3QaAhpgEUjJXJJBExwqw0ApVkzK4nomc2bN5cLF4JPJctsJR7aHF/ERCtBpEJJwhAycyRpCoBARAiJwAEXBkJgQnQHwE6eNbJG2ezo/O1bb7/1m4l769T5MaM0AFDVGbvjSBJEXI2ImRrNBphAFidubhEGqRMHAREbyENd1UyGN5npl//Y/869jz39wsDJB+BMpZkIYkFAOk7gQMIV4IAZiYh76iTCMAOlzcThBlNjZh6TEPao+uNbn/39U/v37y+n3644y2QFAApiHTAPsaoQUuEgDFNAVUkSATkTHCBygIRZpCLmJ9nKTT9+eMu2VatWxaI4fV6cskMrioJl8Ni1HPzBqqwvZWEKIqxuZO6AGgBQmiRwIlNVCSntHhouv/XThx/Zv3r16qSvr08B2Nm0oR9g5PDhw6KxvcwsXuyuiFUkw4QcQgwmoSRLXCPgcGLiuj1a//nA0aFDRVGkfX198WxBzAjk/OPHMwt0mcHncRCTQFCNqMuaHAZ3AxxwNofBzd1NcaLVatUfBsBMQAgAxpd0L084fFGraKYqIiIwIKrDo1PU6HVZMxOhqmp2uBnT8bPJhzMp8cgIn3S3S0A8CnjqcJfAANTdFA6HmhqiGwszgKMVx4MAcGl/v39YQHxyO1BqnVnU1GNkuHs51kZd1QATwwFTY3e3drtCjCpR9eDg+PABAHRLq+XnKs2UA6+jvWyOF4mpA0QOYXV3tVpNyVWjxbKqwIzAsAFY/N2WLT1vTTbC/pHlyM9+9dgbdW3f5yD73CwFXMDEtUaNUckFCYFSEh5mlq2vvnLs8TzvP+eZdqYBi/f0vfL26tVXvJwEWQwSD8xpIGEIj7j7e2ma7Y5uD75+ZF9vmPtCu6fnFp9shD80IzTbYF0AtvHiL2RyzcKejmZ6Bbk1qrI+OKjtd+i96s3e554bm5ptzxXEaWXL81zeBzttoJ5sgOWj/JvhdI4oz3PumTwN/XlOAHCq3vP/9lHZvwEjKigPkY/HEAAAAABJRU5ErkJggg==",fp10:"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAB0AAAAeCAYAAADQBxWhAAAFzUlEQVR42s2WX4hcVx3Hv79zzr0zs7P/ZjYbE3dj45Z2aUY3YGxImq2OghiERBBnSwQrCoYIWqugBX05INgnK1T7Eo1G05jqthLcKNIIzkvIQxi6ie5iTZnGNk4TJ9l0d2dn5t57zu/nQ3bLNm12J0bQ39PhcO/vc76/f+cA/wOju/heVvastW/tW2v5vwUlay3NzMxQtVpVIyMj7+q4UCisHISttbd1pjoFTk1N6UKhIJVKJanX65SrVlWj0TC5djtVr9epXq9TbWpKl8tlteyXbieKOgwp7dixQ4/292/x6XSqpd+8nF8IEmzdiqNHj7b379nf42nOjFy50nz64sV4YmJCrai21sqqVAAAdCfAUqlE923KfWrLPYPfH+jLHlA+VTly6g+XtvT39+99eOejQToe1yZ+7Y18n/r9r3+RZpPlYrHI9XpdlctluVWc7iTfnxwb2xOmg8cS7wphEGzUwNzQxu4LY4XCd/IDfV8NjL5vy6bh9+e7MjubUfvlxl+uL547f7bryLPPtqy1VCwWaRkOADDrxfbgwX0ZjvmhZrM1oEA6bYK8F5dLDW5OLSw1BhldGSG1cWFp6aONxaXjUaLCkV1DXwlS4Qe3f2j0xUvT01NHT55cWBYhHSkdCQdMsKG7S7HkgiDIJN6dbSxGPw+XXn/VcfZKK45fgfC5qJ381ns3vWlD/lAmm90uDhxH7Qe8oH7vtkJ1dnaWV3yupVQAUD2VSnLX47IKghnXpxkZf+OPf6r40feOdtXbr1RGg+C86+83m/P5CPCb2i6qqsS9tLjYyKpAfzydVtuGmygDaHUaXikWi2ytbQL4x/j4eK4wNPCZR/Z+ZA8Jeo0ZmovjpOHEv3pjvvnXa7X6ha33bngmDHoeznSlDpgwZRLn5vpw3q8eKOu1jBIR+eJn94++J98/oY36hE/kAROoNBEIQg4EUQrzXrAYRXzyzatzRwY2p+c8m3tIacOL/rUfnDhxbXVOzTpDQRGR+/aXP/dp76PHvVe9SimXJCoREIVaBQwWQG0gUYNdXcFBGhr4QO3ytceOnTp1YXXbre7VtSaS1Go1AgBFKkwSn42iuBnHSczeA8xgEIuQsAMzOAaLyZjgY7mB7N7du3dnSqVtobVvB3Y6BuFjfl1DtwwRKVKkjdakSXl2WliUaBB7UBS5WMAmDILhXcPDmJycdTMzpXekcM1CqlQqEIAe9+6NTCpMWFyQJMwsHiKA1vqmDIYIWASUYlBLSM4+NTnZfkoERNTxwCdrrdo3MkIkAmaah6IFz0IsouPYkYgADHHek0ucZ+9MEBjVWFz4ZdycO0OA0E0id6y0VpvShycrcWli35DqyX4+SZKU9xIpovTNoxJYWJZ1poVwaanZPHG19s+fPHf6zMKtxbOeUioWi/rw4UryzUcfuX+4t+/JgPQBYclBRENASiswCzwDShFYuNxoxt99+er8D587faZmrVW3XPRrX20WUBbgbx36wp600jZKot3sWQsLAWABk9KGxTORVs4lyWkn0ZM/Pva7aQCuVCrpyclJvhOoAsBPfO1L2ynhZ5jdLmZO2INJWJNWJCIiQl6RKNLqb9dvzD/xs+dPvQgAtlg0tlz2awFvDS9ZAKVSKSOODwnzh73jFjEk1EobbaCVFkUaYO+0NrED/bndknMrhdcJ8G1Qay1ZgAd7U0PEspO9bxmlPCktKjBCgWIQYkDaJtAZIn3Rx9HxXz344Ly1lla9EOROHmYKAB8sld6XH+w+4aJkjMAkSntNBJAERKQhFCqF2Tjm73UfOfYbe7MlqBPYu4WXAai/1+s1eDxtwnBahyFpUt1Gm16tTEop/S/HeD528vWF6dkXrIj8B8/Yd/xAy9eZeahw/5iAx+FkEIq6IXyVIS81XTzzo58evwwAIkJEJHcLfSvMK+tvlEqp+Z4eU61WW+Vy2S1Xycpwu2Pgbc1aq4rFolljn+7GP60HX7VGp9X5f2n/BhW/9Zvy0cgUAAAAAElFTkSuQmCC",fp11:"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABkAAAAaCAYAAABCfffNAAAEDUlEQVR42u2WTWhcVRTH/+fc995MZjKlSUxssR+UomKy8BPagpZBRXDREgpPcaGlCxXcKKIbUXgLoTu/NspYJSgu2gcdFzXQkUg2bUAdLIXEGgTFfqR2kiaZl8zMe+/ee1yk1VQnH7RdejYXHo/zO/9z/ve8B6wvCLcQvN4XZQl0S7DVFHAQ3FAMBQAHQcC3C7o8iSoWi04QFJ0bgEFwHXjTvWYA9qXBZ3fm+5xdjbnmhbFzp6qPPrS34HhZr56oK0NDQ62bHSgDkFf8Yt7buG23x/yMk1GPNxcaR2pzUWX71t5DSat111xt4fCcin7ucjZnUSjMl0olvTS+tQdPQVBkANIy+b58LvMqMZ6Mrkbj0Xx0tntD5yCBi82Wzmuld23t3PRWV0G9m2/O3H8N8J/CnXZGGh/vFQAUqVzk1WrDRtvTzPi22TCT9VYtuTI985Ob6Tjf1VHYn+3wDoilRAPf/GNE0HJFK7WLfN/nMAwNAPjHfNVVRWf2vO2rx4Binrk81ZA7+9Rj2Zz3oDUSN016mskuuGk6VTp+8vIyYFslAICBgQHZ3pPtE0MPc0WeUC73mrzZ2ZWxcZrqc1u25r7+beaXkcrxsycOHti/x2Ma7MgXemLPlPv7+09OTEwkAhABQivMRAXBqH7ntRdfd0TeMFq6jbWJYgYpSqwVlaT6YtRqfhbV06/mZmbyPZsLj+TgzkdJ48yX5UptedvaKunv7xUAUEQ7kiTNGm3qRCzaGEdiAqwkyuVNeS/zts2muUtufGT6VHpiy54tSViumGVjkJXXSrh06Di9DFADBh4grjHWNUZ7lqzXaqU6SdIORzlPbevq25271+SAcXXd/mu6a6JWIwCIY91wHZUVRka0jQUGxEosLIi4g4RnWWGCHfqje+T7uWOAbdf/dhC6dE9EGAVSq7OSWkcggBUiZrJixWpLymMRYyt/ztffP1oenrxmVVrPZSQBUCpV9fP+vh2K+AEmuMwwICKQEBHguMqYVI80F+vvHS0PTwZLedoC/g0h3/eZALz8gr/7jg2FT4lln7UCMRAwYLRYa4WslR8XGs0PSuHweABwsGzIq0KCoKjCMDRvHnpu7wYv8yFZ7DHaphZirtVoia0BY2Ihjj/+dXr+B8CnYCm5rLYgnb9v/ujSyZ53MG617rPGNJVSDitmY6w1VryM50wt6uST6uTvlWq1mvgAhWuoaGthy9QQJkc5nCUQrDZghudlvYv1RvJR7cJsuVqtNnwfFAJ2LcCN7iqOWoxCounFw50bMzFBnrYG3crhxTRNzyzOzn8+e6H2XTg2FvuACsP1AdotSAIA3/fdHhsPwHPvTkxa0+ni2S/KI1eDIKDxIFi3gtWgK/0w0O34hq/2XPB/APgLlzr6nu8ODO4AAAAASUVORK5CYII=",fp12:"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAaCAYAAACtv5zzAAAECElEQVR42rVW328UVRT+zrl3Zn90d0upixQx0YoQrYKJMcjbkGi1hJT0YSRFQ3zwgfg/GIcHn9UQjTHhCYlmR8EYYg0xsYm8kFATIVQsEmJCEKhl21267czcuccHdmmB/lqjJ7m5mdzM+b57fnz3AP+N0XIH/H86BwDVjqcA4DLAfQCPN7/heaq/v1/1jo3ROCBtswsA9jxP+4DyfSgBqLX8hwlSu1fnZYE9TwOA73uFtw/sffrNgZ2ltcaPFu0yMLDF7c49tT6q/d3I6PLGdeXCvsTM/yYTp36o9vqZDR38jk2il1KDM/lo+suPvh2dbv0LAHoFQAsAznTp8dKGzkMR63ONRlxIrRwQOKdrj7061qXTPTaR12xKBUerwQZ3XQBwBgKA7oI8CAAf4BBIh4cHH83G9EJjZmYmMXYOUGlC9vcojo8o4j9ZFx1FtM0k6RwEkXLIpJqkSVNaZB8CmGwecCPpToh2IZv57vKVa0dzImauXp/+enz8ZwCoVCrq+2++qmRYtrN2OqHoUszm/KLyt0vlgAKA3gfkrZ0DxRsytdHNU6O71PkMjC6xI2Rhb87NyeSvp09f/QOI3vX9Qj2blWPHjs0CQBCAg2AhxHrZzJ8dmT20f79bKPHeNJbdJrF5aHFBqHcWMdtz0D9JqXvqyPHjtbvV5CsgRDO5tuVLP9BIFAAyNDS0flNB78myPkjE27QrrtZIrFgFooiVzbOjuyH2AoCLz/q+BpCGIWwY3t9svIR0SCG982Q+kz3AinaYOJUoNsbYFNYisUZiAYGIUtHGALBvTE7aMAzt6lrkeQCADLk5Y1PHpPEday1BwFagrRVXaS6D1bUojj+9OmmvAKCL5XKL9UNSsWQOZsV0dBjbAUIWIiQiACDMrGxqz0dJ8vEnx8OTrdg32S+pQ4sBuMmEO7LZrYCsEyECiZVUCISs2PSXO/PxB59XTvzk+77q6wslCJZ3fl+Z+j5UpSJ23ysvb+jdvOVDVthtTCqACAnYQvR8Y/69y1O1LwDMl8ujEoZY0fl9OejqepGJSDZvfGKHk1HPK2atWYMVizApME+L2Kqu1xUANJ2vai0AqlZ7CQCKpdxzTLROIBExQFBCkEQrldFZZ5MpFtPR0VGzVmm+d4O+5p7GJmalRGnXZWZSikg7DjuunnccdyqXyyXt6P5CmfZNWhHQzdvVUWtxlgmzQlRn5ikiumTi9LMbt2ojIyMjURAsyPFa31MSAQ4fhgoCmOHB17c/0t21y2U3bwnTtdu3Jo6eGDkHIBIB0QL/tp5IEhEKgmDJ3giCgH0fqkmK/u1EQEEQEADuuX6d/to0IT3Xt9KP1Srd1Zp7crAqc1mBBa2yVp8+gtWnAFqGVFvmeR7+AeLixke9Lg9AAAAAAElFTkSuQmCC",bg3:"img/e64d3cd57b56.webp",candy0:"img/92ee955eac65.png",candy1:"img/db50ea593cec.webp",candy2:"img/0f4db259d15d.webp",candy3:"img/8ff9a2410abe.webp",candy4:"img/1b27c9888ac4.webp",candy5:"img/92769cfe20cb.webp",b_think2:"img/6d5235602f2f.webp",g_shy:"img/2be6ab7043dd.webp",g_walk:"img/c3c1c70c09a3.webp",fg2:"img/a6853cb6d5d1.webp",bird:"img/5ade6b436fe3.webp",sun:"img/3edb2b125ece.webp",bg1:"img/b8ffb0be7953.webp",smoke:"img/d5e64ac76faf.webp",b_stand:"img/43dc0f78b4d9.webp",b_point:"img/19b813beb689.webp",g_basket:"img/c5835fa96aad.webp",g_twirl:"img/c5872f669628.webp"};
const $=(q,r=document)=>r.querySelector(q);
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- icons ---------- */
const ICON={
  moon:'<svg viewBox="0 0 20 20"><path fill="currentColor" d="M13 3a7 7 0 1 0 4 12.5A6 6 0 0 1 13 3z"/></svg>',
  star:'<svg viewBox="0 0 20 20"><path fill="currentColor" d="M10 1l2.2 6.8L19 10l-6.8 2.2L10 19l-2.2-6.8L1 10l6.8-2.2z"/></svg>',
  flower:'<svg viewBox="0 0 20 20"><g fill="currentColor"><circle cx="10" cy="5" r="3"/><circle cx="15" cy="9" r="3"/><circle cx="13" cy="15" r="3"/><circle cx="7" cy="15" r="3"/><circle cx="5" cy="9" r="3"/></g><circle cx="10" cy="10.5" r="2.2" fill="rgba(0,0,0,.35)"/></svg>',
  diamond:'<svg viewBox="0 0 20 20"><path fill="currentColor" d="M10 1l6 9-6 9-6-9z"/><path fill="rgba(0,0,0,.25)" d="M10 5l3.4 5L10 15 6.6 10z"/></svg>',
  leaf:'<svg viewBox="0 0 20 20"><path fill="currentColor" d="M10 1c5 4 5 12 0 18C5 13 5 5 10 1z"/><path stroke="rgba(0,0,0,.3)" stroke-width="1" d="M10 4v14"/></svg>',
  dots:'<svg viewBox="0 0 20 20"><g fill="currentColor"><circle cx="10" cy="4" r="2.4"/><circle cx="10" cy="10" r="2.4"/><circle cx="10" cy="16" r="2.4"/></g></svg>',
  cloud:'<svg viewBox="0 0 20 20"><path fill="currentColor" d="M5 15a4 4 0 0 1 .5-8A5 5 0 0 1 15 8a3.5 3.5 0 0 1 0 7z"/></svg>',
  heart:'<svg viewBox="0 0 20 20"><path fill="currentColor" d="M10 18S2 12.5 2 7a4 4 0 0 1 8-1 4 4 0 0 1 8 1c0 5.5-8 11-8 11z"/></svg>',
  arrowR:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12h15M13 6l6 6-6 6"/></svg>',
  arrowL:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M20 12H5M11 6l-6 6 6 6"/></svg>',
  hand:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M9 11V5a1.5 1.5 0 0 1 3 0v5M12 10V3.5a1.5 1.5 0 0 1 3 0V10M15 10V5a1.5 1.5 0 0 1 3 0v7c0 5-3 9-7 9s-6-2-8-6l-1.5-3a1.5 1.5 0 0 1 2.6-1.5L6 13V7a1.5 1.5 0 0 1 3 0v4"/></svg>',
  leafFall:c=>`<svg viewBox="0 0 20 20"><path fill="${c}" d="M3 17C3 8 9 3 17 3c0 8-5 14-14 14z"/><path d="M4 16L14 6" stroke="rgba(0,0,0,.25)" stroke-width="1"/></svg>`,
};
const CAT=`<svg class="cat" viewBox="0 0 64 30"><path class="tail" fill="#1b1b22" d="M8 22c-6 0-8-6-4-8 2-1 3 1 2 2-1 2 1 3 3 3z"/><path fill="#1b1b22" d="M8 26c0-9 9-14 22-14 9 0 15 2 19 4l2-6 3 5 3-4 1 7c2 2 3 5 3 8z"/><path stroke="#f2d48a" stroke-width="1.2" stroke-linecap="round" fill="none" d="M51 19.5q1.5 1.2 3 0M56 19.5q1.2 1 2.4 0"/></svg>`;
const GLASSES=`<svg viewBox="0 0 60 20"><g fill="none" stroke="#1b1b22" stroke-width="2.4"><circle cx="15" cy="11" r="7.5"/><circle cx="45" cy="11" r="7.5"/><path d="M22.5 10q7.5-5 15 0M7.5 9 2 6M52.5 9 58 6"/></g></svg>`;

/* ---------- stories ---------- */
const AIMG={"basket0": "img/f213571cdfb0.webp", "basket1": "img/406094325d47.webp" };
const NIMG={"beans_cut": "img/50cb2b0bd69c.webp", "giant_chase": "img/7ac9a5c05b13.webp", "giant_talk": "img/1376e1bf050d.webp", "girl_receive": "img/4cf88bd0860e.webp", "grandfather_offer_empty": "img/706a4670df00.webp", "grandfather_stand": "img/583f1237c7f8.webp", "jack_base_stand": "img/5124734c4724.webp", "jack_base_surprised": "img/a6da80577c31.webp", "jack_base_talk": "img/8ededbbc1cc6.webp", "jack_garden_happy": "img/450a7dd6f0e4.webp", "jack_garden_offer_basket": "img/9c3707c1a168.webp", "jack_garden_receive_beans": "img/68138dd6ccf0.webp", "jack_harp_harp_run": "img/ba1bc7876ebc.webp", "jack_harp_harp_stand": "img/7b257ee97d9e.webp", "jack_harp_harp_step": "img/329ac1b1342d.webp", "jack_hen_hen_run": "img/25c31e53fed3.webp", "jack_hen_hen_stand": "img/baf6a80ddeb6.webp", "jack_hen_hen_step": "img/013cbfb697a2.webp", "jack_walk_walk_1": "img/eeac9b9fedcc.webp", "jack_walk_walk_2": "img/0fe18b86c24e.webp", "jack_walk_walk_3": "img/3bcf3a470530.webp", "mother_happy": "img/458c20bb5660.webp", "mother_receive": "img/e9cd7e5c2638.webp" };
IMG.k2jackold='img/4fd69d42849d.webp';
IMG.k13hug='img/b97876cf21b3.webp';
IMG.ax0='img/45f975add7a5.webp';
IMG.ax1='img/8557e8886be8.webp';
IMG.ax2='img/8cade7dfc363.webp';
IMG.ax3='img/0f233b19d3fe.webp';






IMG.chips='img/14fce61aa767.webp';
IMG.cow2='img/c62a8d621fd6.webp';
IMG.harp9='img/42c9c7230bf1.webp';
IMG.hen9='img/7d2c9afd0933.webp';
IMG.k2bgc='img/f317bb0bf7ec.webp';
const nj=(k,cls,st)=>`<img class="nj ${cls||''}" src="${NIMG[k]}" alt="" draggable="false" style="${st||''}">`;
const STORIES={
  hansel:{title:'헨젤과 그레텔',cover:'#ddd0b6',ep:'#9dbbe0',rib:'#c9473e'},
  jack:{title:'잭과 콩나무',cover:'#4f6b2f',ep:'#b8c995',rib:'#e0a83a',icon:'<svg viewBox="0 0 60 80"><path d="M30 80C30 55 22 45 30 25S36 5 30 0" stroke="#5d7340" stroke-width="4" fill="none"/><path fill="#7f9a4c" d="M30 58c-12-2-16-10-14-14 8 0 13 6 14 14zM31 40c10-1 15-8 13-12-7 0-12 5-13 12zM29 22c-8-1-11-6-10-9 5 0 9 4 10 9z"/></svg>'},
  pigs:{title:'아기 돼지 삼형제',cover:'#b55d4c',ep:'#ecc0b4',rib:'#3f6aa1',icon:'<svg viewBox="0 0 80 70"><path fill="#b55d4c" d="M10 32 40 8l30 24v34H10z"/><path fill="#8a3f33" d="M4 34 40 4l36 30-4 4L40 11 8 38z"/><rect x="33" y="44" width="14" height="22" fill="#f3e3c0"/><path stroke="#f3e3c0" stroke-width="1.5" d="M14 40h52M14 50h52M14 60h52M30 32v8M50 32v8M24 40v10M56 40v10"/></svg>'},
};
const state={story:null,page:0,choice:{},busy:false};

/* ---------- bookshelf: books reorder among themselves; the shelf row decides the story ---------- */
// 아기 돼지 삼형제 몸·귀 그림 (pgPig 에서 써요)
const CHARS={"pig1": {"x": 292.5, "y": 434, "w": 218.7, "body": "img/256f0e945540.webp", "parts": []}, "pig2": {"x": 771.7, "y": 470, "w": 194.8, "body": "img/96fe660ce618.webp", "parts": []}, "pig3": {"x": 1279.3, "y": 435, "w": 174.2, "body": "img/c40f9c7d3a8a.webp", "parts": []}};
const duo=()=>'';
const tw=(x,y,s,dl,t)=>`<span class="tw" style="left:${x}%;top:${y}%;width:${s}em;--dl:${dl}s;--t:${t||2.4}s">${ICON.star}</span>`;
function leaves(n){let h='';const cols=['#8fa35c','#d98a4a','#b9c46a','#c66b3d','#7c9150'];for(let i=0;i<n;i++){h+=`<span class="leaf fx" style="left:${(i*97)%92+2}%;--t:${8+(i*37)%7}s;--dl:${-(i*1.9)}s;--dx:${(i%2?1:-1)*(2+i%4)}em;width:${1+(i%3)*.3}em">${ICON.leafFall(cols[i%cols.length])}</span>`}return h}
function fireflies(n){let h='';for(let i=0;i<n;i++){const r=k=>((i*53+k*31)%100)/100;h+=`<span class="ff fx" style="left:${8+r(1)*84}%;top:${35+r(2)*50}%;--t:${6+r(3)*5}s;--dl:${-r(4)*6}s;--a:${(r(5)-.5)*8}em;--b:${(r(6)-.5)*5}em;--c2:${(r(7)-.5)*8}em;--d2:${(r(8)-.5)*5}em"></span>`}return h}

/* a character that changes pose when tapped: poses = [[img, sheetHeightPx, xShift%]] ; 465px on the sheet = 44% of the art height */
function leaf(src,t=.45,n=12){
  let h='';
  for(let i=n;i>=1;i--){ const z=-(t*i/n).toFixed(3); h+=`<img class="th${i===n?' bk':''}" src="${src}" alt="" draggable="false" style="transform:translateZ(${z}cqw)">` }
  return `<span class="dleaf">${h}<img class="fr" src="${src}" alt="" draggable="false"></span>`;
}
const SPRAR={"hwalk": 0.6687, "gwalk": 0.5523, "hrun": 0.8896, "grun": 0.7396, "heat": 0.426, "geat": 0.4088, "hreach": 0.7295, "gkey": 0.5727, "gland": 0.8, "hpoint": 0.7023, "hboard": 0.7909, "gboard": 0.6091, "kwave": 0.4273, "ksit": 0.4477, "kboard": 0.4977, "wwalk": 0.9146, "wstand": 0.6271, "kwalk": 0.5771, "bread": 1.638, "grise": 0.6083, "glook": 0.4229, "krock": 0.9773};
const SPRSEQ={krock4:['krock',[2,3,2,1]],gwalk4:['gwalk',[1,2,3,4]],grun4:['grun',[1,3,2,4]]};
function sprHTML(key,n,cls='',style='',dur=.5){
  if(SPRSEQ[key]){ const [k,seq]=SPRSEQ[key]; return `<span class="spr n4 ${cls}" style="--d:${dur}s;aspect-ratio:${SPRAR[k]};${style}">`+seq.map((f,i)=>`<img src="${IMG[k+'_'+f]}" alt="" draggable="false" style="animation-delay:calc(var(--d) * ${-(n-i)/n})">`).join('')+`</span>` }
  return `<span class="spr n${n} ${cls}" style="--d:${dur}s;aspect-ratio:${SPRAR[key]};${style}">`+
    Array.from({length:n},(_,i)=>`<img src="${IMG[key+'_'+(i+1)]}" alt="" draggable="false" style="animation-delay:calc(var(--d) * ${-(n-i)/n})">`).join('')+`</span>`;
}
function withSpr(chr,key,n,h,dur=.5,extra=''){ return chr.replace(/<\/button>$/,sprHTML(key,n,'inchr',`height:${h}cqh;${extra}`,dur)+'</button>') }
function swapToSpr(btn,key,n,{dur=.5,k=1,hold=false,flip=false,h=null}={}){
  if(!btn) return null; const on=btn.querySelector(':scope > img.on');
  const H=h||(on?parseFloat(on.style.height)*k:40);
  btn.querySelectorAll(':scope > .sprx').forEach(x=>x.remove());
  btn.insertAdjacentHTML('beforeend',sprHTML(key,n,'inchr sprx'+(hold?' hold':''),`height:${H}cqh;${flip?'scale:-1 1;':''}`,dur));
  btn.classList.add('sprmode'); const sp=btn.querySelector(':scope > .sprx'); if(hold) sp.querySelector('img').classList.add('on'); return sp;
}
function sprHold(key,n,cls,style,i=0){ let k=-1; return sprHTML(key,n,'hold '+cls,style).replace(/<img /g,m=>(++k===i?'<img class="on" ':m)) }
function sprFrame(sp,i){ if(!sp) return; [...sp.querySelectorAll('img')].forEach((m,j)=>m.classList.toggle('on',j===i)) }
function unSpr(btn){ if(!btn) return; btn.querySelectorAll(':scope > .sprx').forEach(x=>x.remove()); btn.classList.remove('sprmode') }
function chr2(id,x,y,poses,unit=1,flip=false,act='pose'){
  return `<button class="chr2${flip?' flip':''}" data-act="${act}" style="left:${x}%;top:${y}%" aria-label="${id==='hansel'?'헨젤':'그레텔'}">`+
    poses.map(([k,h,dx],i)=>`<img class="${i?'':'on'}" src="${IMG[k]}" alt="" draggable="false" style="height:${(h/unit/465*44).toFixed(2)}cqh;--dx:calc(-50% + ${dx}%)">`).join('')+`</button>`;
}
/* footprints from the drawn trail, re-laid one by one along the path so the trail follows its bend.
   per print: [position along path 0..1, its angle in the drawing, left/right offset, width %] */
const FOOT=[[0,33.4,-23.3,3.18],[.078,31,23.9,3.18],[.223,28.8,-19.5,2.91],[.35,28,16.7,2.53],[.459,27.1,-14,2.26],[.554,23.6,13.2,1.95],[.64,25.6,-8.1,1.8],[.73,33.7,-3.7,1.57],[.812,31.2,10.1,1.42],[.871,29.5,-8.5,1.3],[.93,39.4,-.3,1.11],[.981,38.1,5.8,.96],[1,25.6,-6.8,.92]];
function footTrail(pts){
  const P=pts.map(([x,y])=>[x*16.72,y*9.41]); let L=[0];
  for(let i=1;i<P.length;i++) L.push(L[i-1]+Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]));
  const at=d=>{let i=1;while(i<P.length-1&&L[i]<d)i++;const t=(d-L[i-1])/(L[i]-L[i-1]);return[P[i-1][0]+(P[i][0]-P[i-1][0])*t,P[i-1][1]+(P[i][1]-P[i-1][1])*t,P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]]};
  return FOOT.map(([f,src,off,w],k)=>{
    let [x,y,dx,dy]=at(L[L.length-1]*f*.99); const len=Math.hypot(dx,dy);
    x+=(-dy/len)*off*.8; y+=(dx/len)*off*.8;
    const rot=Math.atan2(dx,-dy)*180/Math.PI-src;
    return `<span class="prop foot" style="left:${(x/16.72).toFixed(2)}%;top:${(y/9.41).toFixed(2)}%;width:${w}%;--rot:${rot.toFixed(1)}deg;--dl:${(k*.38).toFixed(2)}s"><img src="${IMG['fp'+k]}" alt=""></span>`;
  }).join('');
}
/* footprints placed one by one along the measured centreline of the right-hand path.
   size, spacing and flattening all follow the path's perspective (wide & near -> narrow & far) */
const RPATH=[[60.5,71.2],[63,69],[66,67.4],[69,66.1],[72,64.6],[75,62.5],[78,60.1],[80,57.4],[81.2,55.4],[81.4,53.6],[81,52.2],[81.3,50.7],[82.4,49.4]];
function footTrail3(){
  const P=RPATH.map(([x,y])=>[x*16.72,y*9.41]); const L=[0];
  for(let i=1;i<P.length;i++) L.push(L[i-1]+Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]));
  const at=d=>{let i=1;while(i<P.length-1&&L[i]<d)i++;const t=Math.min(1,(d-L[i-1])/(L[i]-L[i-1]));return[P[i-1][0]+(P[i][0]-P[i-1][0])*t,P[i-1][1]+(P[i][1]-P[i-1][1])*t,P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]]};
  let d=0,k=0,h='';
  while(d<L[L.length-1]-4){
    let [x,y,dx,dy]=at(d); const yp=y/9.41;
    const w=Math.max(.5,.55+(yp-50)*.058);                 // print width in % of the picture
    const sq=Math.max(.36,.62-(71-yp)*.012);                 // ground flattening, stronger far away
    const len=Math.hypot(dx,dy), side=(k%2?1:-1)*w*16.72*.42;
    const px=x+(-dy/len)*side*.9, py=y+(dx/len)*side*sq;
    const rot=Math.atan2(dx,-dy/sq)*180/Math.PI;
    h+=`<span class="prop foot" style="left:${(px/16.72).toFixed(2)}%;top:${(py/9.41).toFixed(2)}%;width:${w.toFixed(2)}%;--sq:${sq.toFixed(2)};--rot:${rot.toFixed(1)}deg;--dl:${(k*.32).toFixed(2)}s"><img src="${k%2?IMG.fpR:IMG.fpL}" alt=""></span>`;
    d+=w*16.72*2.4; k++;
  }
  return h;
}
function lookLoop(btn,a,b,ms){ if(!btn) return; clearInterval(btn._lk); btn.classList.add('snapimg'); setPose(btn,a,false); let t=0;
  btn._lk=setInterval(()=>{ if(!btn.isConnected){ clearInterval(btn._lk); return } t^=1; setPose(btn,t?b:a,false) },ms) }
function turnHead(btn,src){ if(!btn) return; const cur=btn.querySelector('img.on'); if(cur&&cur.getAttribute('src')===src) return;
  btn.classList.remove('turn'); void btn.offsetWidth; btn.classList.add('turn'); clearTimeout(btn._tt);
  btn._tt=setTimeout(()=>{ btn.classList.add('snapimg'); setPose(btn,src,false); setTimeout(()=>btn.classList.remove('snapimg'),60) },170);
  setTimeout(()=>btn.classList.remove('turn'),420) }
function setPoseFade(btn,src){ if(!btn) return; setPose(btn,src,false) }
function setPose(btn,src,flip){
  if(!btn) return; const imgs=[...btn.querySelectorAll('img')];
  imgs.forEach(m=>m.classList.toggle('on',m.getAttribute('src')===src)); btn.classList.toggle('flip',!!flip);
}
function pageHansel(i){
  const C=state.choice;
  const ARRIVE17=()=>({ kind:'scene', img:'bg17', ar:2, need:'enter', tx:[3,3,40], sound:'arrive',
          text:()=>(C.clue==='bell'?'요정의 빛을 따라 숲을 빠져나오자 날이 밝아 왔어요. 보라색 조끼를 입은 아이가 앞장서서 걸었어요.':'강을 건너자 보라색 조끼를 입은 아이가 앞장서서 걸었어요.')+' "저기가 우리 집이야!" 아침 햇살 아래 작은 오두막이 보였어요.'+
            (C.enter?' <span class="res">문이 열리고 아이의 엄마가 두 팔을 벌리며 나왔어요. "엄마!" 아이는 달려가 엄마 품에 와락 안겼어요.</span>':''),
          fx:()=>(`<div class="pair arrive17${C.enter?' still':''}">${sprHTML('hwalk',4,'runner','left:4%;bottom:9%;height:37%',1)}${sprHTML('gwalk4',4,'runner g','left:14.4%;bottom:8.5%;height:33%',1)}${(state.choice.cross||state.choice.clue==='bell')?sprHTML('kwalk',4,'runner','left:25.6%;bottom:9.5%;height:27.2%',.95):''}</div>`+
            `<div class="mom17${C.enter?' on f3':''}"><img class="hg" src="${IMG.mkhg}" alt="" draggable="false"><span class="mk">${[1,2,3].map(n=>`<img class="m${n}" src="${IMG['mk'+n]}" alt="" draggable="false">`).join('')}</span></div>`+
            (C.enter?'':`<button class="doorbtn17 door17" data-act="enter17" aria-label="오두막 문 두드리기" style="left:84.6%;top:31%;width:9.4%;height:44%"></button>`)) });
  const DAWN=C.act==='bread';
  const RUNHOME=[
        { kind:'scene', img:DAWN?'bg9d':'bg9', ar:1672/941, dark:!DAWN, tx:[53,4,44],
          text:()=>state.choice.free?(DAWN?'이제 무서운 마녀는 없어요. 남매는 손을 꼭 잡고 아침 햇살이 비추는 숲길을 천천히 걸었어요.':'이제 무서운 마녀는 없어요. 남매는 손을 꼭 잡고 별빛이 비추는 숲길을 천천히 걸었어요.'):'남매는 손을 꼭 잡고 깜깜한 숲길을 힘껏 달렸어요. 과자집 불빛이 점점 멀어졌어요.',
          fx:()=>(DAWN?'':fireflies(5))+(state.choice.free
            ?`<div class="pair runin walkin9">${sprHTML('hwalk',4,'runner','left:18%;bottom:9%;height:46.5%',1.05)}${sprHTML('gwalk4',4,'runner g','left:33.2%;bottom:8.5%;height:41.2%',1.05)}</div>`
            :`<div class="pair runin">${sprHTML('hrun',4,'runner','left:18%;bottom:9%;height:46.5%',.48)}${sprHTML('grun4',4,'runner g','left:33.2%;bottom:8.5%;height:41.2%',.48)}</div>`) },
        { kind:'scene', img:DAWN?'bg10d':'bg10', ar:1672/941, dark:!DAWN, tx:[14.5,2.5,34],
          text:(DAWN?'햇살':'별빛')+' 아래 걷고 또 걷자 낯익은 오두막이 보였어요. 집으로 돌아온 남매는 다시는 서로의 손을 놓지 않기로 약속했어요.',
          fx:()=>(DAWN?'':fireflies(4))+`<div class="smoke" style="left:11.8%;top:25.4%">${[0,-2.2,-4.4].map(d=>`<img src="${IMG.smoke}" alt="" style="--dl:${d}s">`).join('')}</div>`+
            `<div class="pair gohome">`+`${sprHTML('hwalk',4,'runner','left:18%;bottom:9%;height:46.5%',1.05)}${sprHTML('gwalk4',4,'runner g','left:33.2%;bottom:8.5%;height:41.2%',1.05)}`+`</div>`+
            `` },
        { kind:'fin' }];
  const P=[
    { kind:'scene', img:'bg1', ar:1672/941, tx:[4,4,44],
      text:'깊은 숲 가장자리 작은 오두막에 헨젤과 그레텔 남매가 살았어요. 굴뚝에서는 하얀 연기가 몽글몽글 피어올랐어요.',
      fx:()=>`<div class="smoke" style="left:11.8%;top:25.4%">${[0,-2.2,-4.4].map(d=>`<img src="${IMG.smoke}" alt="" style="--dl:${d}s">`).join('')}</div>`+
        `<button class="hs quiet" data-act="smoke" style="left:11.8%;top:29%;width:4.5%;aspect-ratio:1" aria-label="굴뚝"></button>`+
        chr2('hansel',57.5,92,[['b_stand',465,0],['b_flowers',466,0],['b_point',456,6]])+
        chr2('gretel',70,93.5,[['g_basket',422,0],['g_twirl',418,-4],['g_bouquet',416,0]])},
    { kind:'scene', img:null, ar:1672/941, tx:[4,5,44],
      text:'다음 날, 아버지와 새어머니는 남매를 데리고 숲속 깊이 들어갔어요. 걷고 또 걷다 보니 어느새 해가 저물어 갔어요.',
      fx:()=>`<div class="walkcam"><div class="walkbob">
          <div class="sky"><i class="day"></i><i class="sunset"></i><i class="dusk"></i>
            <i class="duskstars">${tw(40,8,.9,0)+tw(48,16,.6,-.7,2)+tw(62,10,.8,-1.3)+tw(70,22,.5,-.4,2.6)+tw(36,24,.5,-1.9,3)+tw(56,32,.6,-1.1)}</i></div>
          <button class="sunwrap" data-drag="sun" aria-label="해 (아래로 끌기)"><img src="${IMG.sun}" alt="" draggable="false"></button>
          <img class="fg2" src="${IMG.fg2}" alt="" draggable="false">
          <button class="bird" data-act="bird" aria-label="새"><img src="${IMG.bird}" alt="" draggable="false"></button>
        </div></div>`},
    { kind:'scene', img:'bg3', ar:1672/941, need:'path', dark:true, night:true, tx:[4,5,44],
      text:()=>'해가 지자 숲은 어둑어둑해졌어요. 눈앞에 두 갈래 길이 나타났는데, 한쪽엔 사탕이, 한쪽엔 발자국이 이어져 있었어요.'+
        (C.path==='candy'?' <span class="res">달콤한 냄새에 그레텔의 배에서 꼬르륵 소리가 났어요.</span>':C.path==='home'?' <span class="res">헨젤이 속삭였어요. "우리가 걸어온 발자국이야!"</span>':''),
      opts:[['candy','사탕 길','#f4a6c3'],['home','발자국 길','#c9a27a']],
      fx:()=>`<span class="nightsky fx"></span>`+footTrail3()+
        [[15.3,47.6,1.2],[18.6,49.6,1.9],[30.5,57.5,2.5],[34,60.8,2.9],[37.5,64.3,2.8],[40.6,68.2,4.2]].map(([x,y,w],k)=>`<span class="prop candy" style="left:${x}%;top:${y}%;width:${w}%;--dl:${-k*.4}s"><img src="${IMG['candy'+k]}" alt=""></span>`).join('')+
        [[17,45],[31,53],[36,57.5],[39,62],[33,64]].map(([x,y],k)=>`<span class="tw candyspark" style="left:${x}%;top:${y}%;width:.75em;--dl:${-k*.5}s;--t:2.2s">${ICON.star}</span>`).join('')+
        `<span class="latestars fx">${tw(44,8,.7,0)+tw(66,6,.6,-1)+tw(52,18,.5,-1.8,2.6)+tw(58,4,.5,-.7,2.2)+tw(37,14,.4,-1.4,3)}</span><span class="latestars fx">${fireflies(3)+[[5,36],[11,42]].map(([x,y],k)=>`<span class="ff fx" style="left:${x}%;top:${y}%;--t:${6+k%3*1.5}s;--dl:${-k*1.1}s;--a:${(k%2?1:-1)*2.5}em;--b:${-1.5+k%3}em;--c2:${(k%2?-1:1)*2}em;--d2:${1-k%2}em"></span>`).join('')}</span>`+
        `<button class="hs ${C.path==='candy'?'chosen':C.path?'quiet':''}" data-choose="path:candy" style="left:30%;top:57%;width:13%;aspect-ratio:1" aria-label="사탕 길 고르기"></button>`+
        `<button class="hs ${C.path==='home'?'chosen':C.path?'quiet':''}" data-choose="path:home" style="left:72%;top:61%;width:13%;aspect-ratio:1" aria-label="발자국 길 고르기"></button>`+
        chr2('hansel',42.5,91.5,[['b_think2',444,0],['b_point',456,6]])   /* 지도는 나중에 그루터기에서 찾으니, 여기서는 들고 있지 않아요 */+
        chr2('gretel',59.5,92,[['gL',460,0],['gR',460,0]])},
    ...(C.path==='candy'
      ? [{ kind:'scene', img:'bg4', ar:1672/941, dark:true, dim:true, tx:[4,5,44], sound:'autoDoor', longanim:il=>il.classList.add('opened'),
          text:'사탕 길 끝에는 과자로 지은 집이 있었어요. 삐걱, 문이 열리더니 등이 굽은 할머니가 손짓했어요. "어서 오렴, 안에 맛있는 게 잔뜩 있단다."',
          fx:()=>`<span class="winglow fx" style="left:60.4%;top:53%"></span><span class="winglow fx" style="left:84.3%;top:53%;animation-delay:-1.3s"></span>`+
            `<div class="smoke" data-big="8cqw" style="left:80%;top:18.8%">${[0,-2.2,-4.4].map(d=>`<img src="${IMG.smoke}" alt="" style="--dl:${d}s;--sw:6.5cqw">`).join('')}</div>`+
            `<button class="hs quiet" data-act="smoke" style="left:80%;top:23%;width:5%;aspect-ratio:1" aria-label="굴뚝"></button>`+
            [[67.3,23.3],[70.9,22.6],[74.6,24.6],[77.2,25.8],[65.3,26.8],[63.4,29.8],[61.2,33.5],[59.3,37],[57.2,41.2],[71.3,30.8],[73.4,36.5],[83.2,43.3],[86.3,44],[88.7,44.5],[79.5,43],[76.2,40]].map(([x,y],k)=>`<span class="tw candyspark" style="left:${x}%;top:${y}%;width:.7em;--dl:${-k*.37}s;--t:2.6s">${ICON.star}</span>`).join('')+
            fireflies(3)+[[6,40],[14,45]].map(([x,y],k)=>`<span class="ff fx" style="left:${x}%;top:${y}%;--t:${6+k}s;--dl:${-k*1.3}s;--a:${(k%2?1:-1)*3}em;--b:${-2+k%3}em;--c2:${(k%2?-1:1)*2}em;--d2:${1-k%2}em"></span>`).join('')+
            `<span class="eyes fx" style="left:68.95%;top:53.5%;width:2.1%"><i></i><i></i></span>`+
            `<span class="doorwrap opens" style="left:68%;top:45.17%;width:5.62%;height:19.55%"><img src="${IMG.door}" alt="" draggable="false"></span>`+
            `<img class="dooropen" src="${IMG.dooropen}" alt="" draggable="false" style="left:70.51%;top:47.08%;width:3.11%;height:17.64%">`+
            `<button class="hs doorhint" data-act="opendoor" style="left:70.8%;top:55%;width:6%;aspect-ratio:.5;border-radius:40% 40% 0 0" aria-label="문"></button>`+
            `<button class="cookie" data-act="cookie" style="left:64.35%;top:47.5%;width:3.3%" aria-label="과자"><img src="${IMG.cookie}" alt="" draggable="false"></button>`+
            `<div class="walkin">`+
              withSpr(chr2('hansel',31.5,91,[['b_run',798,0],['b_point',456*1.95,6],['b_crouch',286*1.95,0],['b_think2',444*1.95,0],['b_stand',465*1.95,0]],1.95),'hwalk',4,42,.62)+
              withSpr(chr2('gretel',46.5,87.5,[['g_walk',421,0],['g_basket',422,0],['g_shy',395,0]],1,true,'putdown'),'gwalk',4,41,.62).replace('class="spr n4 inchr"','class="spr n4 inchr mirror"')+
            `</div>`+
            `<div class="witchwalk" style="left:62%;top:88%"><button class="witch nw" data-act="witch" aria-label="마녀"><img class="wst" src="${IMG.wpush1}" alt="" draggable="false"><span class="handglow"></span>${sprHTML('wwalk',4,'wwk','',.8)}</button></div>`},
        { kind:'scene', img:'bg5', ar:1672/941, need:'act', tx:[3,3,44], sound:'witchAuto', longanim:il=>il.classList.add('wgone'),
          text:()=>'할머니는 남매를 집 안으로 데려와 식탁에 빵을 내놓았어요. "이 빵을 먹고 있으렴. 나는 금방 다녀오마."'+
            (C.act==='bread'?' <span class="res">남매는 따뜻한 빵을 한 입 베어 물었어요.</span>':C.act==='side'?' <span class="res">남매는 살금살금 옆방으로 걸어갔어요.</span>':''),
          fx:()=>`<span class="ovenglow fx"></span><span class="roomwarm"></span><span class="drowse"></span>`+
            `<button class="ovenbtn" data-act="stoke" aria-label="불" style="left:86.8%;top:35.4%;width:11.6%;height:16.6%"></button>`+
            `<span class="oven" style="left:86.8%;top:35.4%;width:11.6%;height:16.6%"><span class="ovenlight"></span>`+
              [[52,100,40,0,1],[33,100,27,-.45,-1],[71,100,25,-.8,1],[55,100,30,-1.2,-1]].map(([x,y,w,d,f])=>`<span class="flame" style="left:${x}%;bottom:${100-y+6}%;width:${w}%;--dl:${d}s;--fx:${f}"><img src="${IMG.flame}" alt=""></span>`).join('')+
            `</span><img class="logs" src="${IMG.logs}" alt="" style="left:88.82%;top:44.1%;width:9.27%">`+
            `<span class="door5${C.act?' still':''}" style="left:32.6%;top:16.79%;width:10.53%;height:45.7%">${leaf(IMG.door5,.65)}</span>`+
            `<img class="tablefg" src="${IMG.tablefg}" alt="" draggable="false" style="left:59.99%;top:52.39%;width:39.89%">`+
            (C.act?'':`<div class="witchout" data-act="witchgo" style="left:57.4%;top:93.3%"><span class="witchidle nw" role="button" aria-label="할머니"><img src="${IMG.wstand_1}" alt="" draggable="false">${sprHTML('wwalk',4,'wexit','',.8)}</span></div>`+
              ``)+
            `<span class="plateshadow" style="left:75.66%;top:57.9%;width:11.4%"></span>`+
            `<button class="bread5${C.act?' ready':''}" data-choose="act:bread" aria-label="빵" style="left:70.9%;top:50.6%;width:9.6%">${sprHold('bread',6,'','width:100%;position:relative;display:block',C.act==='bread'?4:0)}</button>`+
            [0,1,2].map(k=>`<span class="steam fx" style="left:${72.8+k*2}%;top:${46.5-k}%;--dl:${-k}s"><svg viewBox="0 0 10 20"><path d="M5 19c-4-4 4-6 0-10s4-6 0-8" stroke="currentColor" fill="none" stroke-width="1.4" stroke-linecap="round"/></svg></span>`).join('')+
            chr2('hansel',17.5,93.5,[['b_stand',465,0],['b_think2',444,0]],.89)+
            chr2('gretel',31.5,91.5,[['gR',460,0],['gL',460,0]],.89)+
            `<button class="hs later${C.act?' ready':''} ${C.act==='bread'?'chosen':C.act?'quiet':''}" data-choose="act:bread" style="left:76.2%;top:52%;width:9%;aspect-ratio:1" aria-label="빵 먹기"></button>`+
            `<button class="hs later${C.act?' ready':''} ${C.act==='side'?'chosen':C.act?'quiet':''}" data-choose="act:side" style="left:3%;top:58%;width:8%;aspect-ratio:.6;border-radius:40%" aria-label="옆방으로 가기"></button>`},
        ...(C.act==='side'?[{ kind:'scene', img:'bg7b', ar:1672/941, tx:[3,3,40], need:'win',
          text:()=>'할머니가 나간 사이 옆방에 들어간 남매는 깜짝 놀랐어요. 선반 위 뾰족한 모자와 빗자루, 수상한 약병들… 할머니는 마녀였어요! 닫힌 덧창 너머로 바람 소리가 들려왔어요.'+(C.win?' <span class="res">헨젤이 덧창을 열며 속삭였어요. "저기로 나가면 숲으로 돌아갈 수 있어!"</span>':''),
          fx:()=>`<span class="shutO l" style="left:64.77%;top:16.05%;width:7.78%;height:39.00%">${leaf(IMG.shutOL,.9)}</span>`+
            `<span class="shutO r" style="left:88.64%;top:13.07%;width:6.52%;height:40.28%">${leaf(IMG.shutOR,.9)}</span>`+
            `<span class="shutC l" data-drag="shutter" style="left:72.49%;top:14.77%;width:8.07%;height:36.24%">${leaf(IMG.shutL,.9)}</span>`+
            `<span class="shutC r" data-drag="shutter" style="left:80.56%;top:14.03%;width:8.13%;height:36.98%">${leaf(IMG.shutR,.9)}</span>`+
            `<span class="nightair"></span>`+chr2('gretel',43,93,[['g_basket',422,0],['g_shy',395,0]],.84)+
            chr2('hansel',56.5,92,[['b_stand',465,0],['b_point',456,6],['b_think2',444,0]],.84) },
        { kind:'scene', img:'bg8n', ar:1672/941, dark:true, need:'out', tx:[3,3,40],
          text:()=>'남매는 창문을 넘어 살금살금 빠져나왔어요. 먼저 내려온 헨젤이 창틀에 앉은 그레텔에게 손을 내밀었어요.'+(C.out?' <span class="res">그레텔이 사뿐히 뛰어내리자, 헨젤이 깜깜한 숲길을 가리켰어요. "이쪽이야!"</span>':''),
          fx:()=>`<span class="nightbits">`+tw(8,4,.6,0)+tw(22,9,.5,-1.1,2.6)+tw(38,3,.6,-.6,2.2)+
            [[12,48],[30,40],[40,62],[6,70],[24,80]].map(([x,y],k)=>`<span class="ff fx" style="left:${x}%;top:${y}%;--t:${6+k}s;--dl:${-k*1.3}s;--a:${(k%2?1:-1)*3}em;--b:${-2+k%3}em;--c2:${(k%2?-1:1)*2}em;--d2:${1-k%2}em"></span>`).join('')+`</span>`+
            `<span class="h8">${C.out?sprHold('hpoint',2,'mirror','height:52cqh',1):sprHold('hreach',2,'','height:52cqh')}</span>`+
            (C.out?`<span class="g8 down rise look">${sprHold('glook',1,'','',0)}</span>`
              :`<button class="g8" data-drag="sill" aria-label="그레텔 (아래로 끌어 뛰어내리기)">${sprHold('gland',2,'','height:100%;position:relative')}</button>`) },
        ...RUNHOME]:[]),
        ...(C.act==='bread'?[{ kind:'scene', img:'bg6', ar:1672/941, tx:[53,2.5,44], sound:'witchSteps', longanim:true,
          text:'눈을 떠 보니 헨젤은 커다란 나무 우리에 갇혀 있었어요. 새벽빛이 밝아 올 무렵, 저벅저벅 발소리가 가까워졌어요.',
          fx:()=>`<span class="ovenglow fx" style="opacity:.6"></span>`+
            `<span class="oven" style="left:86.8%;top:35.4%;width:11.6%;height:16.6%"><span class="ovenlight"></span>`+
              [[52,100,34,0,1],[35,100,22,-.45,-1],[68,100,20,-.8,1]].map(([x,y,w,d,f])=>`<span class="flame" style="left:${x}%;bottom:${100-y+6}%;width:${w}%;--dl:${d}s;--fx:${f}"><img src="${IMG.flame}" alt=""></span>`).join('')+
            `</span><img class="logs" src="${IMG.logs}" alt="" style="left:88.82%;top:44.1%;width:9.27%">`+
            `<span class="door5 still" style="left:32.6%;top:16.79%;width:10.53%;height:45.7%">${leaf(IMG.door5,.65)}</span>`+
            `<img class="tablefg" src="${IMG.tablefg}" alt="" draggable="false" style="left:59.99%;top:52.39%;width:39.89%">`+
            `<img class="cage" src="${IMG.cagehansel}" alt="우리에 갇힌 헨젤" draggable="false" style="left:${40/16.72}%;top:${215/9.41}%;width:${360/16.72}%;filter:drop-shadow(.25cqw .5cqw .5cqw rgba(70,40,15,.35))">`+
            `<button class="ovenbtn" data-act="tooven" aria-label="화덕으로" style="left:86.8%;top:35.4%;width:11.6%;height:16.6%"></button>`+
            chr2('gretel',38.3,93,[['g_basket2',415,0],['g_basket',422,0],['g_walk',421,0]],.97,true)+
            `<span class="lid top"></span><span class="lid bot"></span>`},
          { kind:'scene', img:'bg15', ar:2, need:'push', tx:[53.5,2.5,44], sound:'ovenScene',
          text:()=>'끼이익, 문이 열리고 할머니가 들어왔어요. "화덕에 불이 잘 붙었는지 들여다보렴." 속셈을 눈치챈 그레텔이 말했어요. "어떻게 하는지 모르겠어요. 먼저 보여 주세요."'+
            (C.push?' <span class="res">할머니가 화덕 안으로 고개를 들이밀자, 그레텔은 있는 힘껏 밀어 넣고 쾅! 문을 닫았어요.</span>':''),
          fx:()=>{ const sp=(c,k,l,h,b=7)=>`<img class="sp ${c}" src="${IMG[k]}" alt="" draggable="false" style="left:${l}%;bottom:${b}%;height:${h}cqh">`;
            return `<span class="ovenglow fx" style="left:73%;top:56%;width:26%"></span>`+
            `<span class="oven" style="left:65.45%;top:42.62%;width:14.99%;height:23.22%"><span class="ovenlight"></span>`+
              [[58,30,0,1],[42,22,-.45,-1],[72,20,-.8,1],[52,26,-1.2,-1]].map(([x,w,d,f])=>`<span class="flame" style="left:${x}%;bottom:14%;width:${w}%;--dl:${d}s;--fx:${f}"><img src="${IMG.flame}" alt=""></span>`).join('')+
            `</span>`+
            `<img class="patch15" src="${IMG.patch15}" alt="" draggable="false" style="left:79.93%;top:36.98%;width:17.14%;height:39.23%">`+
            (C.push?'':`<span class="dopen15" style="left:82.19%;top:39.01%;width:12.97%;height:34.95%"><img src="${IMG.dopen15}" alt="" draggable="false"></span>`)+
            `<span class="door15${C.push?' shut':''}" style="left:65.45%;top:42.62%;width:14.99%;height:23.22%">${leaf(IMG.door15,1)}</span>`+
            `<span class="seam15${C.push?' on':''}" style="left:72.9%;top:54%"></span>`+
            `<span class="door5 ${C.push?'still':'d15'}" style="left:7.9%;top:18%;width:12.2%;height:50.2%">${leaf(IMG.door5,.65)}</span>`+
            (C.push
              ? chr2('gretel',35,93,[['g_basket2',415,0],['g_shy',395,0],['g_walk',421,0]],.89)
              : chr2('gretel',30,93,[['g_basket2',415,0],['g_shy',395,0],['g_walk',421,0]],.89,false,'grab').replace('<button ','<button data-drag="push" ')+
                `<div class="witch15" style="left:55%;top:93%"><span class="wbody">${sprHTML('wwalk',4,'','height:100%;position:relative;display:block',.8)}</span></div>`+
                sp('w1 enter','wpush1',41,46.1)+sp('w2','wpush2',44.5,38.2)+sp('w3','wpush3',43,29.2,22)+
                sp('g1','gpush1',20,41.1)+sp('g2','gpush2',23.5,39.1)+sp('g3','gpush3',25.5,39)+
                ``)+
            `` } },
          { kind:'scene', img:'bg18', ar:1672/941, need:'free', tx:[53,2.5,44],
          text:()=>'할머니가 사라진 부엌, 식탁 위에서 무언가 반짝였어요. 헨젤이 갇힌 우리를 여는 열쇠였어요!'+
            (C.free?' <span class="res">철커덕! 우리 문이 활짝 열리고, 드디어 헨젤이 풀려났어요. 이제 현관문으로 달려 나가요!</span>':''),
          fx:()=>`<span class="door5 still" style="left:32.6%;top:16.79%;width:10.53%;height:45.7%">${leaf(IMG.door5,.65)}</span>`+
                        `<img class="cage cage17${C.free?' gone':''}" src="${IMG.cagehansel}" alt="우리에 갇힌 헨젤" draggable="false" style="left:${40/16.72}%;top:${215/9.41}%;width:${360/16.72}%">`+
            `<img class="cage cageopen17${C.free?' on':''}" src="${IMG.cageopen}" alt="문이 열린 우리" draggable="false" style="left:${40/16.72}%;top:${215/9.41}%;width:${500/16.72}%">`+
            chr2('gretel',47,93,[['g_basket2',415,0],['g_shy',395,0],['g_walk',421,0]],.97,true)+
            (C.free?'':
              `<button class="key17" aria-label="열쇠 (우리로 끌어다 놓기)" style="left:76%;top:57.2%;width:10.5%"><span class="keyfx"><img src="${IMG.key}" alt="" draggable="false"></span></button>`)+
            `<button class="doorbtn17" data-act="exitdoor" aria-label="현관문으로 나가기" style="left:32.6%;top:16.79%;width:10.53%;height:45.7%"></button>` },
          ...RUNHOME]:[])]
      : [{ kind:'scene', img:'bg11', ar:1672/941, dark:true, tx:[4,4,44],
          text:'발자국을 따라 걷던 남매는 졸졸 흐르는 시냇가에 다다랐어요. 건너편 바위 위에서 보라색 조끼를 입은 아이가 손을 흔들었어요.',
          fx:()=>`<button class="waterhit" data-act="water" aria-label="시냇물"></button>`+
            [[42,52,0],[63,60,-1.6],[76,76,-.8],[90,82,-2.3],[55,57,-3.1]].map(([x,y,d])=>`<img class="ripamb" src="${IMG.rip2}" alt="" style="left:${x}%;top:${y}%;--dl:${d}s">`).join('')+
            [[33,74,-26,0],[28.3,68.5,-34,1],[24.3,63.4,-40,2],[21.2,59.4,-46,3],[19,56,-50,0]].map(([x,y,r,k],i)=>`<img class="ft10" src="${IMG['ft'+(k+1)]}" alt="" style="left:${x}%;top:${y}%;width:${3.4-i*.45}%;--r:${r}deg;--dl:${i*.45}s">`).join('')+
            [[36,6,'st1',3.2,0],[47,15,'st2',1.8,-1.1],[53,4,'st3',2.4,-.6],[40,22,'st2',1.4,-1.7],[28,13,'st3',1.7,-2.2]].map(([x,y,k,w,d])=>`<button class="star10" data-act="star" style="left:${x}%;top:${y}%;width:${w}%;--dl:${d}s" aria-label="별"><img src="${IMG[k]}" alt=""></button>`).join('')+
            [[12,40],[30,46],[58,38],[84,48],[70,30],[8,70]].map(([x,y],k)=>`<span class="ff10" style="left:${x}%;top:${y}%;--t:${7+k}s;--dl:${-k*1.4}s;--a:${(k%2?1:-1)*3}em;--b:${-2+k%3}em;--c2:${(k%2?-1:1)*2}em;--d2:${1-k%2}em"><img src="${IMG[k%2?'sun2':'sun1']}" alt=""></span>`).join('')+
            [0,1,2,3].map(k=>`<img class="lf10" src="${IMG['lf'+(k%3+1)]}" alt="" style="left:${[14,46,72,88][k]}%;--t:${9+k*2}s;--dl:${-k*3.1}s;--dx:${(k%2?-1:1)*6}em">`).join('')+
            `<button class="kid10 n" data-act="kidwave" aria-label="아이에게 인사하기">${sprHold('krock',3,'','height:100%;position:relative',0)}</button>`+
            `<img class="run10 g" src="${IMG.g10}" alt="" draggable="false">`+
            `<img class="run10 h" src="${IMG.h10}" alt="" draggable="false">` },
        { kind:'scene', img:'bg12', ar:2, dark:true, need:'clue', tx:[3,3,44],
          text:()=>'시냇물을 따라 걷던 세 아이는 숲속 공터의 그루터기 위에서 낡은 지도와 작은 종을 발견했어요.'+
            (C.clue==='map'?' <span class="res">헨젤이 지도를 펼치자 개울 위 다리로 가는 빨간 점선이 보였어요.</span>':C.clue==='bell'?' <span class="res">종을 흔들자 맑은 소리가 숲 깊숙이 울려 퍼졌어요.</span>':''),
          fx:()=>[[8,53,0],[19,58,-1.7],[30,49,-3]].map(([x,y,d])=>`<img class="ripamb" src="${IMG.rip2}" alt="" style="left:${x}%;top:${y}%;--dl:${d}s;width:5%">`).join('')+
            [[10,30],[36,20],[74,34],[90,46],[60,14]].map(([x,y],k)=>`<span class="ff10" style="left:${x}%;top:${y}%;--t:${7+k}s;--dl:${-k*1.4}s;--a:${(k%2?1:-1)*3}em;--b:${-2+k%3}em;--c2:${(k%2?-1:1)*2}em;--d2:${1-k%2}em"><img src="${IMG[k%2?'sun2':'sun1']}" alt=""></span>`).join('')+
            `<img class="kid12 v${C.clue?' saw-'+C.clue:''}" src="img/6028f9f14b4f.webp" alt="" draggable="false"><img class="kid12 h${C.clue?' saw-'+C.clue:''}" src="img/fbed0512ce5e.webp" alt="" draggable="false"><img class="kid12 g${C.clue?' saw-'+C.clue:''}" src="img/fb186f1f0dd1.webp" alt="" draggable="false">`+
            `<img class="stump12" src="${IMG.stump}" alt="" draggable="false">`+
            `<button class="clue map" data-drag="map" aria-label="낡은 지도 (옆으로 끌어 펼치기)"><img class="fold" src="${IMG.mapF}" alt="" draggable="false"><img class="op" src="${IMG.map}" alt="" draggable="false"></button>`+
            `<button class="clue bell" data-drag="bell" aria-label="작은 종 (좌우로 흔들기)"><img src="${IMG.bell}" alt="" draggable="false"></button>`+
            `<span class="chimewave"></span><span class="chimewave w2"></span>` },
        ...(C.clue==='bell'?[
          { kind:'scene', img:'fn1bg', ar:2, dark:true, need:'fairy', tx:[3,3,40],
          text:()=>'종소리가 울리자 어두운 숲 저편에서 반짝이는 빛이 하나 다가왔어요.'+(C.fairy?' <span class="res">작은 요정이 팔랑팔랑 날아와 말했어요. "길을 잃었구나. 내가 오두막까지 데려다줄게."</span>':''),
          fx:()=>fnc('fn1c0',14,28,58)+fnc('fn1c1',30,33,53)+fnc('fn1c2',46.5,31,55)+
            `<button class="fnbell" data-drag="fnbell" data-act="fnbell" aria-label="종 (좌우로 흔들기)" style="left:59.09%;top:52.89%;width:2.8%"><img src="${IMG.fnp1}" alt="" draggable="false"></button>`+fnc('fn1fist',46.5,31,55,'fnfist')+
            `<img class="fn fnfairy${C.fairy?' in':''}" src="${IMG.fn1c3}" alt="요정" draggable="false" style="left:72%;top:30%;height:20%">` },
          { kind:'scene', img:'fn2bg', ar:2, dark:true, need:'follow', tx:[3,3,40],
          text:()=>'요정이 날아가는 곳마다 작은 빛이 하나씩 켜졌어요. 아이들은 빛을 따라 숲길을 걸었어요.'+(C.follow?' <span class="res">빛길을 따라가자 어느새 숲 깊은 곳까지 와 있었어요.</span>':''),
          fx:()=>{ const f=!!C.follow; return `<div class="fngrp" style="--g:${f?5:0}">`+fnc('fn2c0',23,31,50,'w')+fnc('fn2c1',40,38,43,'w')+fnc('fn2c2',54,37,44,'w')+`</div><button class="fnfairy2${f?' done':''}" data-act="fnfly2" aria-label="요정 따라가기" style="left:${f?93:77}%;top:${f?25:35}%"><img src="${IMG.fn2c3}" alt="요정" draggable="false"></button>`+
            [[77,39.5,1],[80.5,33,.76],[84,34.5,.9],[87.5,28,.66],[90.5,28.5,.78]].map(([x,y,z],k)=>`<button class="fndot${f?' on':''}" data-act="fnfly2" data-k="${k}" aria-label="빛" style="left:${x}%;top:${y}%;width:${(4.6*z).toFixed(2)}%;--k:${k}"></button>`).join('') } },
          { kind:'scene', img:'fn3bg', ar:2, dark:true, need:'cart', tx:[3,3,40],
          text:()=>'그런데 좁은 숲길을 바퀴가 진흙에 빠진 낡은 수레가 꽉 막고 있었어요. 요정이 말했어요. "이 수레를 치워야 지나갈 수 있어!" 세 아이는 힘을 모아 수레를 밀었어요.'+(C.cart?' <span class="res">"영차, 영차!" 덜컹 소리와 함께 수레가 진흙에서 빠져나와 길이 활짝 열렸어요.</span>':''),
          fx:()=>`<div class="fncart" style="--x:${C.cart?1:0}">`+fnc('fn3c0',20.2,47.6,41.6)+fnc('fn3c1',33.8,50.0,40.0)+fnc('fn3c2',43.4,47.6,42.4)+`<img class="fn cart" src="${IMG.fnp0}" alt="수레" draggable="false" style="left:51.5%;top:55%;width:48.5%"></div>`+
            `<img class="fn fnfly" src="${IMG.fn3c3}" alt="요정" draggable="false" style="left:72%;top:19%;height:16%">`+
            (C.cart?'':`<button class="fnpush" data-drag="fncart" aria-label="수레 밀기 (오른쪽으로 끌기)"></button>`) },
          { kind:'scene', img:'fn4bg', ar:2, dark:true, need:'home', tx:[3,3,38],
          text:()=>'숲을 빠져나오자 요정이 손가락으로 멀리 한 곳을 가리켰어요. "저기 불빛이 보이니?"'+(C.home?' <span class="res">작은 빛들이 길을 따라 하나씩 켜지며 오두막까지 이어졌어요. 그 너머로 해가 떠오르며 숲이 환하게 밝아졌어요. "우리 집이야!"</span>':''),
          fx:()=>`<div class="fnhome${C.home?' lit':''}">`+fnc('fn4c0',6,32,60)+fnc('fn4c1',34,39,53)+fnc('fn4c2',46,36,56)+`<img class="fn fnfly" src="${IMG.fn4c3}" alt="요정" draggable="false" style="left:60%;top:37%;height:17%">`+
            [[68,57],[72.5,54],[76.5,51],[80,48],[83.5,45.5]].map(([x,y],k)=>`<span class="fnway" style="left:${x}%;top:${y}%;--d:${k*.35}s"></span>`).join('')+`<span class="fnwin"></span></div><img class="fndawn" src="${IMG.fn4dawn}" alt="" draggable="false"><span class="fnsun"></span><span class="fnrays"></span>`+
            (C.home?'':`<button class="fnhouse" data-act="fnhouse" aria-label="멀리 보이는 오두막"></button>`) },
          ARRIVE17(),
          { kind:'fin' }]:[]),
        ...(C.clue==='map'?[{ kind:'scene', img:'bg14', ar:2, dark:true, need:'cross', tx:[3,3,44],
          text:()=>'빨간 점선을 따라가자 넓은 개울이 나타났어요. 지도 속 돌다리는 무너져 있었고, 강가에는 낡은 나룻배 한 척이 흔들리고 있었어요.'+
            (C.cross==='boat'?' <span class="res">세 아이가 나룻배에 올라타자, 배가 삐걱이며 물 위로 미끄러져 나갔어요.</span>':C.cross==='bridge'?' <span class="res">세 아이는 무너진 돌다리 끝에서 개울 속 징검돌을 하나씩 밟으며 조심조심 건너편으로 건너갔어요.</span>':' <span class="res hintline">아이들을 한 명씩 배에 태워 주세요.</span>'),
          fx:()=>`<span class="moon14"></span>`+
            [[63,52,9,'1.2em',4.2],[66,58,6,'-1em',5.1],[64.5,64,7,'.8em',3.7],[67,69,5,'-.7em',4.6],[35,53,4,'.6em',5.5],[80,56,4,'-.6em',4.9]].map(([x,y,w,mx,t],k)=>`<span class="glint14" style="left:${x}%;top:${y}%;width:${w}%;--mx:${mx};--t:${t}s;--dl:${-k*.9}s"></span>`).join('')+
            [[27,64,0],[13,58,-1.4],[45,50,-2.6],[72,62,-.8],[88,57,-3.1]].map(([x,y,d])=>`<img class="ripamb" src="${IMG.rip2}" alt="" style="left:${x}%;top:${y}%;--dl:${d}s;width:5%">`).join('')+
            [[8,28],[30,22],[52,30],[92,40],[76,20]].map(([x,y],k)=>`<span class="ff10" style="left:${x}%;top:${y}%;--t:${7+k}s;--dl:${-k*1.4}s;--a:${(k%2?1:-1)*3}em;--b:${-2+k%3}em;--c2:${(k%2?-1:1)*2}em;--d2:${1-k%2}em"><img src="${IMG[k%2?'sun2':'sun1']}" alt=""></span>`).join('')+
            `<button class="boat14 sb" data-drag="boat" aria-label="낡은 나룻배" style="left:15.5%;top:42.5%;width:18%"><span class="sbw"><img class="sb-b" src="${IMG.sbBoat}" alt="" draggable="false"><img class="ly p sbk" src="${IMG.kboard_3}" alt="" draggable="false" style="left:42.68%;top:14.28%;width:16.33%"><img class="ly h sbk" src="${IMG.hboard_3}" alt="" draggable="false" style="left:20.85%;top:11.14%;width:29.49%"><img class="ly g sbk" src="${IMG.gboard_3}" alt="" draggable="false" style="left:53.90%;top:11.14%;width:22.71%"><img class="sb-f" src="${IMG.sbFront}" alt="" draggable="false" style="top:56.05%"></span></button>`+
            `<span class="br14 l" aria-hidden="true" style="left:62%;top:32.5%;width:16.5%"><img src="${IMG.brL14}" alt="" draggable="false"></span>`+
            `<span class="br14 r" aria-hidden="true" style="left:84%;top:31.5%;width:16.2%"><img src="${IMG.brR14}" alt="" draggable="false"></span>`+
            `<button class="k14 h" data-drag="kid" aria-label="헨젤 (배로 옮기기)" style="left:30.6%;top:46.34%;width:16.35%">${sprHold('hboard',3,'kspr','')}</button>`+`<button class="k14 p" data-drag="kid" aria-label="아이 (배로 옮기기)" style="left:45.06%;top:46.74%;width:7.8%">${sprHold('kboard',3,'kspr','')}</button>`+`<button class="k14 g" data-drag="kid" aria-label="그레텔 (배로 옮기기)" style="left:53.65%;top:51.01%;width:11.31%">${sprHold('gboard',3,'kspr','')}</button>`+
            `` },
          ...(C.cross==='boat'?[{ kind:'scene', img:'bg16', ar:2, dark:true, need:'row', tx:[3,3,44], sound:'river',
          text:()=>'세 아이를 태운 나룻배가 달빛 아래 강물 위로 나아갔어요. 저 멀리 마을 불빛이 깜박였어요.'+
            (C.row?' <span class="res">노를 저을수록 하늘이 밝아졌어요. 어느새 아침 해가 떠오르고, 강 건너 마을이 가까워졌어요.</span>':''),
          fx:()=>`<img class="sky16" src="${IMG.sky16}" alt="" draggable="false"><span class="sky16b"><span class="moon16"></span><span class="sun16"></span></span><span class="mist16"></span>`+
            `<div class="rowboat${C.row?' done':''}" style="--rp:${C.row?1:0}">`+
              `<span class="wake16"></span><img class="boat16 fwd" src="${IMG.boatrow}" alt="" draggable="false"></div>`+
            (C.row?'':`<button class="rowpad" data-drag="row" aria-label="노 젓기 (왼쪽으로 끌었다 놓기를 반복)"></button>`+
              `<span class="rowhint"><svg viewBox="0 0 120 40"><path d="M110 20 C80 6 40 6 12 20" fill="none" stroke="#fffaf0" stroke-width="3" stroke-linecap="round" stroke-dasharray="2 9"/><path d="M22 11 10 20l12 9" fill="none" stroke="#fffaf0" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg></span>`) },
          ARRIVE17(),
          { kind:'fin' }]:C.cross==='bridge'?[ARRIVE17(),{ kind:'fin' }]:[])]:[]),]),
  ];
  return i===undefined?P:P[i];
}
const fnc=(k,x,y,h,c='')=>`<img class="fn ${c}" src="${IMG[k]}" alt="" draggable="false" style="left:${x}%;top:${y}%;height:${h}%">`;
function pagesFor(id){ if(id==='hansel') return pageHansel(); if(id==='jack') return pageJack(); return [{kind:'soon'}]; }
/* ================= 잭과 콩나무 ================= */
const JS={soil:[63,94,19], holes:[.26,.52,.78], holeY:89, stalkX:68.8, stalkB:12};
const ji=(k,cls,st)=>`<img class="jx ${cls||''}" src="${IMG[k]}" alt="" draggable="false" style="${st||''}">`;
function jSoil(n){ const [x,b,w]=JS.soil; return `<span class="jsoil" data-s="${n<0?'x':n}" style="left:${x}%;bottom:${100-b}%;width:${w}%">${[0,1,2,3].map(i=>`<img class="s${i}" src="${IMG['jsoil'+i]}" alt="" draggable="false">`).join('')}</span>` }
function jNight(){ return `<span class="jskyn" style="--m:${cssUrl(IMG.jskym)}"></span><span class="jmoon"></span>`+
  `<span class="jstars" style="--m:${cssUrl(IMG.jskym)}">${Array.from({length:30},(_,k)=>`<i style="left:${(k*37.7)%100}%;top:${(k*23.3)%48}%;--d:${(k%5)*.5}s;--s:${.35+(k%3)*.2}"></i>`).join('')}</span>`+
  `<span class="jnight"></span><span class="jwin"></span>` }

// Jack continuity: one kitchen, one source plant, one original chest.
IMG.k7='img/20560a148a60.webp';
IMG.k5castle='img/ba115cf6e157.webp';IMG.door6='img/2d37f33f8bb5.webp';IMG.door6in='img/6d0c3c891b05.webp';IMG.board7='img/423c3de6a47c.webp';
IMG.jackChestClosed='img/4ea18bbaa029.webp'; IMG.jackChestOpen='img/cc77fc142f11.webp';
IMG.cs0='img/17d5473e8c09.webp';IMG.cf0='img/c1d8bdb3712b.webp';IMG.cs1='img/c3dc5cf19e8e.webp';IMG.cf1='img/dce0274b4f88.webp';IMG.cs2='img/7ba29ee3c855.webp';IMG.cf2='img/7f21cf0810dc.webp';
function jCastlePlant(){ return `<img class="jk-castle-stalk" src="${IMG.jst4}" alt="콩나무" draggable="false"><img class="jk-castle-cloud" src="${IMG.k5castle}" alt="" draggable="false">` }
function jKitchenRest(){ return `<img class="jk-sleep" src="${IMG.gsleep}" alt="잠든 거인" draggable="false"><img class="jk-table-front" src="${IMG.k7}" alt="" draggable="false"><img class="jk-room-chest open" src="${IMG.jackChestOpen}" alt="열린 나무 상자" draggable="false"><img class="jk-eggbasket" src="${AIMG.basket1}" alt="황금알 바구니" draggable="false">` }

function pageJack(){
  const C=state.choice;
  return [
    { kind:'scene', img:'k1bg', ar:2, need:'trade', tx:[12,4,37],
      text:()=>'잭과 엄마는 너무 가난해서 하나뿐인 소를 팔기로 했어요. 시장으로 가는 길에 만난 할아버지가 손바닥을 내밀었어요. "그 소를 이 콩과 바꾸지 않겠니? 아주 신기한 콩이란다."'+(C.trade?' <span class="res">잭은 콩을 꼭 쥐고 소의 고삐를 할아버지에게 건넸어요.</span>':''),
      fx:()=>{ const t=!!C.trade; const G='left:63.4%;bottom:4.3%;height:91.4%', J='left:-2.2%;bottom:4.3%;height:80.2%'; return `<div class="k1g${t?' traded':''}">`+
        `<img class="k1 cow" src="${IMG.cow2}" alt="소" draggable="false" style="left:26.49%;top:31.12%;width:33.99%">`+
        nj('grandfather_offer_empty','ol1',G)+nj('grandfather_stand','ol2',G)+
        nj('jack_base_stand','jk1',J)+nj('jack_garden_receive_beans','jk2',J)+nj('jack_base_talk','jk3',J)+
        (t?'':`<button class="k1beans" data-drag="k1beans" aria-label="콩 (잭에게 건네기)" style="left:65.2%;top:52.2%;width:9%"><img src="${NIMG.beans_cut}" alt="" draggable="false"></button>`)+
        `</div>` } },
    { kind:'scene', img:'k2bg', ar:2, need:'plant', tx:[12,4,37],
      text:()=>'집에 돌아온 잭은 밭에 콩을 심기로 했어요. 모종삽으로 흙을 파고, 콩을 한 알씩 넣고, 물을 주어야 해요.'+(C.plant?' <span class="res">흙을 꼭꼭 덮고 물을 듬뿍 주자, 작은 새싹이 고개를 내밀었어요.</span>':''),
      fx:()=>{ const d=!!C.plant; return jSoil(d?3:-1)+
        `<img class="k2jack" src="${IMG.k2jackold}" alt="잭" draggable="false">`+
        `<img class="k2bag" src="${IMG.k2bag}" alt="" draggable="false">`+
        (d?'':[[32.5,92],[34.8,94.8],[34.2,89.8]].map(([x,y],k)=>`<button class="jt t-bean" data-drag="jt" data-tool="bean" aria-label="콩" style="left:${x}%;top:${y}%;width:2.3%" data-l="${x}" data-t="${y}">${ji('jbean','',`rotate:${[-14,22,4][k]}deg`)}</button>`).join(''))+
        `<button class="jt t-trowel" data-drag="jt" data-tool="trowel" aria-label="모종삽" style="left:76%;top:88%;width:5%" data-l="76" data-t="88">${ji('jtrowel')}</button>`+
        `<button class="jt t-can" data-drag="jt" data-tool="can" aria-label="물뿌리개" style="left:86%;top:87%;width:7.5%" data-l="86" data-t="87">${ji('jcan','c0')}${ji('jcanp','c1')}</button>` } },
    { kind:'scene', img:'k2bg', ar:2, need:'grow', tx:[12,4,37], sound:'jgrow2',
      text:()=>'그날 밤, 잭이 잠든 사이 달빛 아래에서 새싹이 쑥쑥 자라기 시작했어요.'+(C.grow?' <span class="res">해가 뜰 무렵, 콩나무는 구름 위까지 닿아 있었어요.</span>':''),
      fx:()=>`<span class="jsun"></span>`+
        `<span class="jstalk">${[[1,11.8],[2,32.6],[3,74.6],[4,100]].map(([n,h])=>ji('jst'+n,'k'+n,`left:${JS.stalkX}%;bottom:${JS.stalkB}%;height:${h}%`)).join('')}</span>`+jNight() },
    { kind:'scene', img:'k2bg', ar:2, tx:[12,4,37],
      text:'다음 날 아침, 문을 열고 나온 잭은 깜짝 놀랐어요. 밤새 자란 콩나무가 구름 위까지 쭉 뻗어 있었거든요! "우아, 저 꼭대기에는 뭐가 있을까?"',
      fx:()=>`<button class="k4stalk" data-act="k4sway" aria-label="콩나무">${ji('jst4','k4s')}</button>`+`<img class="k4cl k4cl1" src="${IMG.ccCloudL}" alt="" draggable="false">`+
        `<img class="k4jack nj" src="${NIMG.jack_base_surprised}" alt="잭" draggable="false">` },
    { kind:'scene', ar:2, need:'climb', tx:[4,5,40],
      text:()=>'잭은 콩나무 줄기를 꼭 붙잡고 위로, 위로 올라갔어요. 구름이 점점 발아래로 멀어졌어요.'+(C.climb?' <span class="res">한참을 오르자 구름 위로 무언가 커다란 것이 보이기 시작했어요.</span>':''),
      fx:()=>`<div class="k5" style="--p:${C.climb?1:0}"><img class="k5sky" src="${IMG.k11bg}" alt="" draggable="false">`+
        `<i class="k5stalk3"></i>`+
        `<span class="k5jack" data-f="0">${[0,1,2,3].map(i=>`<img class="f${i}" src="${IMG['k5cl'+i]}" alt="" draggable="false">`).join('')}</span><img class="k5cloud" src="${IMG.cloudband}" alt="" draggable="false">${[[6,-45,15,135,1],[30,-95,10,170,2],[76,-30,17,105,1],[88,-120,9,190,2],[18,-150,12,205,1]].map(([x,y,w,v,k])=>`<img class="k5puff" src="${IMG['puff'+k]}" alt="" draggable="false" style="left:${x}%;top:${y}cqh;width:${w}%;--v:${v}cqh">`).join('')}</div>`+
        `<button class="k5pad" data-drag="k5" aria-label="콩나무 오르내리기 (위아래로 끌기)"></button>` },
    { kind:'scene', img:'k5castle', ar:2, tx:[33,4,25.5],
      text:'콩나무 꼭대기에 다다르자 폭신한 구름 위에 커다란 성이 우뚝 서 있었어요. "구름 위에 성이 있다니!" 잭은 구름을 밟고 성문 쪽으로 걸어갔어요.',
      fx:()=>jCastlePlant()+`<span class="k6jack"><span class="nc4" style="--d:.64s"><img src="${NIMG.jack_walk_walk_1}" alt=""><img src="${NIMG.jack_walk_walk_2}" alt=""><img src="${NIMG.jack_walk_walk_3}" alt=""><img src="${NIMG.jack_walk_walk_2}" alt=""></span><img class="st" src="${NIMG.jack_base_stand}" alt="잭" draggable="false"></span>`+
        `<button class="k6door${C.door?' open':''}" data-act="k6door" aria-label="성문 두드리기" style="--d:${cssUrl(IMG.door6)};--din:${cssUrl(IMG.door6in)}"><span class="din"></span><span class="lf l"><i class="fa"></i><i class="fb"></i><i class="fe"></i><i class="fh"></i></span><span class="lf r"><i class="fa"></i><i class="fb"></i><i class="fe"></i><i class="fh"></i></span></button>`,
      need:'door' },
    { kind:'scene', img:'k7', ar:2, need:'hide', tx:[3,2,43],
      text:()=>'성 안으로 들어온 잭은 고소한 빵 냄새를 따라 부엌으로 갔어요. 그때, 복도에서 “쿵, 쿵!” 무거운 발소리가 들려왔어요. 깜짝 놀란 잭은 뚜껑이 열린 커다란 나무 상자를 발견했어요. “누가 오는 거지? 잠깐 숨어 있어야겠어!”'+(C.hide?' <span class="res">잭은 재빨리 상자 속으로 들어가 뚜껑을 살짝 닫았어요.</span>':''),
      fx:()=>{ const h=!!C.hide; return `<img class="k7board" src="${IMG.board7}" alt="" draggable="false"><span class="k7steam">${[0,1,2].map(i=>`<i style="--i:${i}"></i>`).join('')}</span><button class="k7bread${h?' bit':''}" data-act="k7bread" aria-label="빵"><img class="b0" src="img/358c1c589c5b.webp" alt="" draggable="false"><img class="b1" src="img/14526163752e.webp" alt="" draggable="false"></button>`+
        `<button class="k7chest" data-act="k7chest" data-s="${h?0:2}" aria-label="나무 상자 (눌러서 숨기)"><img class="c0" src="img/4ea18bbaa029.webp" alt="" draggable="false"><img class="c1" src="img/5a8d29cfdea2.webp" alt="" draggable="false"><img class="c2" src="img/8c79704af808.webp" alt="" draggable="false"><img class="c3" src="${IMG.jchest}" alt="" draggable="false"></button>`+
        (h?'':`<span class="k7jack"><img src="${NIMG.jack_base_stand}" alt="잭" draggable="false"></span>`) } },
    { kind:'scene', img:'k7', ar:2, need:'egg', tx:[3,2,43], sound:'k8in', longanim:true,
      text:()=>'쿵, 쿵! 커다란 거인이 암탉과 황금 하프를 들고 부엌에 들어왔어요. 하프를 식탁에 세워 두고 암탉에게 말했어요. "알을 낳아라!" 상자 틈으로 내다보던 잭은 눈이 휘둥그레졌어요.'+(C.egg?' <span class="res">암탉이 낳은 것은 반짝반짝 빛나는 황금알이었어요!</span>':''),
      fx:()=>`<img class="k8giant nj" src="${NIMG.giant_talk}" alt="거인" draggable="false">`+
        `<img class="k8basket b0 k8put" src="${AIMG['basket'+(C.egg?1:0)]}" alt="" draggable="false">`+
        `<button class="k8hen" data-act="k8hen" data-f="0" aria-label="암탉"><img class="h0" src="img/ededbe6aade0.webp" alt="" draggable="false"><img class="h1" src="img/9b6e26039055.webp" alt="" draggable="false"><img class="h2" src="img/77ca511c79f3.webp" alt="" draggable="false"></button>`+
        `<img class="jk-room-chest" src="${IMG.jackChestClosed}" alt="잭이 숨어 있는 상자" draggable="false"><img class="k9it harp" src="${IMG.harp9}" alt="황금 하프" draggable="false">` },
    { kind:'scene', img:'k7', ar:2, need:'loot', tx:[3,2,43],
      text:()=>'배가 부른 거인은 식탁 앞 의자에 기대어 드르렁드르렁 코를 골며 잠이 들었어요. 상자에서 살금살금 나온 잭의 눈에 식탁 위의 황금알 낳는 암탉과 황금 하프가 보였어요. 무엇을 가져갈까요?'+(C.loot?(C.loot==='harp'?' <span class="res">잭은 황금 하프를 품에 꼭 안았어요.</span>':' <span class="res">잭은 암탉을 품에 꼭 안았어요.</span>'):''),
      fx:()=>jKitchenRest()+`<div class="k9pick${C.loot?' tk tk-'+C.loot:''}">`+
        `<img class="k9it harp" src="${IMG.harp9}" alt="" draggable="false"><img class="k9it hen" src="${IMG.hen9}" alt="" draggable="false">`+
        nj('jack_base_stand','pj pj0')+nj('jack_hen_hen_stand','pj pjh')+nj('jack_harp_harp_stand','pj pjp')+
        (C.loot?'':`<button class="k8pk harp" data-act="k9loot" data-v="harp" aria-label="황금 하프 가져가기" style="left:35%;top:25.5%;width:10.5%;height:25%"></button><button class="k8pk hen" data-act="k9loot" data-v="hen" aria-label="암탉 가져가기" style="left:20%;top:32%;width:9%;height:18.5%"></button>`)+`</div>` },
    { kind:'scene', img:'k7', ar:2, need:'escape', tx:[3,2,43],
      text:()=>(C.loot==='harp'?'황금 하프를':'암탉을')+' 품에 안은 잭은 발소리를 죽이고 부엌 문 쪽으로 살금살금 걸어갔어요. 어서 문 쪽으로 가야 해요!'+(C.escape?' <span class="res">잭은 발소리를 죽이고 부엌 문을 빠져나갔어요.</span>':''),
      fx:()=>jKitchenRest()+`<div class="k9pick">`+`<img class="k9it ${C.loot==='harp'?'hen':'harp'}" src="${C.loot==='harp'?IMG.hen9:IMG.harp9}" alt="" draggable="false">`+`</div>`+
        (C.escape?'':`<button class="k9jack ready" data-drag="k9" aria-label="잭 (눌러서 도망가기)"><span class="jsw" data-f="0"><img class="f0" src="${C.loot==='harp'?NIMG.jack_harp_harp_stand:NIMG.jack_hen_hen_stand}" alt="" draggable="false"></span></button>`)+
        `<span class="k9door"></span>` },
    { kind:'scene', img:'k5castle', ar:2, need:'chase', tx:[33,4,25.5], sound:'k10',
      text:()=>'"이 녀석, 거기 서라!" 잠에서 깬 거인이 성문을 박차고 뛰어나왔어요. 잭은 '+(C.loot==='harp'?'하프를':'암탉을')+' 안고 콩나무를 향해 힘껏 달렸어요.'+(C.chase?' <span class="res">잭은 콩나무 줄기에 훌쩍 매달렸어요.</span>':''),
      fx:()=>jCastlePlant()+`<img class="k10door" src="${IMG.door9o}" alt="" draggable="false">`+
        `<img class="k10giant nj${C.chase?' far':''}" src="${NIMG.giant_chase}" alt="거인" draggable="false">`+
        (C.chase?'':`<button class="k10jack${C.loot==='harp'?' harp':''}" data-drag="k10" aria-label="잭 (콩나무 쪽으로 끌기)"><img src="${C.loot==='harp'?NIMG.jack_harp_harp_run:NIMG.jack_hen_hen_run}" alt="" draggable="false"></button>`) },
    { kind:'scene', ar:2, need:'descend', tx:[4,5,40],
      text:()=>'잭은 콩나무를 타고 아래로, 아래로 내려갔어요. 위에서는 거인이 쿵쿵 뒤따라 내려오고 있었어요.'+(C.descend?' <span class="res">드디어 발이 땅에 닿았어요. "엄마, 도끼를 주세요!"</span>':''),
      fx:()=>`<div class="k5 k11" style="--q:${C.descend?1:0}"><img class="k5sky" src="${IMG.k11bg}" alt="" draggable="false">`+
        `<i class="k5stalk3"></i>`+
        `<span class="k11jack" data-f="0">${[0,1,2,3].map(i=>`<img class="f${i}" src="${IMG[(C.loot==='harp'?'jhd':'jd')+i]}" alt="" draggable="false">`).join('')}</span><img class="k5cloud" src="${IMG.cloudband}" alt="" draggable="false">${[[6,-45,15,135,1],[30,-95,10,170,2],[76,-30,17,105,1],[88,-120,9,190,2],[18,-150,12,205,1]].map(([x,y,w,v,k])=>`<img class="k5puff" src="${IMG['puff'+k]}" alt="" draggable="false" style="left:${x}%;top:${y}cqh;width:${w}%;--v:${v}cqh">`).join('')}</div>`+
        (C.descend?'':`<button class="k5pad k11pad" data-drag="k11" aria-label="콩나무 내려가기 (아래로 끌기)"></button>`) },
    { kind:'scene', img:'k2bgc', ar:2, need:'chop', tx:[4,5,40],
      text:()=>'잭은 엄마가 건넨 도끼로 콩나무 밑동을 힘껏 내리쳤어요. 쿵! 쿵! 쿵!'+(C.chop?' <span class="res">우지끈! 콩나무가 쓰러지고, 거인은 다시는 내려오지 못했어요.</span>':''),
      fx:()=>{ const d=!!C.chop; const dirs=[]; for(let i=0;i<6;i++){ let x; do{ x=K12DIRS[Math.floor(Math.random()*4)] }while(i&&x===dirs[i-1]); dirs.push(x) }
        const rot={ArrowUp:0,ArrowRight:90,ArrowDown:180,ArrowLeft:270}, nm={ArrowUp:'위',ArrowRight:'오른쪽',ArrowDown:'아래',ArrowLeft:'왼쪽'};
        return `<div class="k12${d?' down':''}" data-n="${d?3:0}" data-seq="${dirs.join(',')}" data-hits="${d?6:0}">`+
        `<div class="k12st"><img class="s s0" src="${IMG.cs0}" alt="" draggable="false"><img class="s s1" src="${IMG.cs1}" alt="" draggable="false"><img class="s s2" src="${IMG.cs2}" alt="" draggable="false"><img class="fl f0" src="${IMG.cf0}" alt="" draggable="false"><img class="fl f1" src="${IMG.cf1}" alt="" draggable="false"><img class="fl f2" src="${IMG.cf2}" alt="" draggable="false"><img class="kf stump" src="${IMG.kstump}" alt="" draggable="false"><img class="kf top" src="${IMG.ktop}" alt="" draggable="false"></div><span class="kdust">${[0,1,2,3,4,5].map(i=>`<i style="--i:${i}"></i>`).join('')}</span>${[[72,20,74,88,20,130],[80,12,86,90,-40,200],[90,30,95,86,60,95],[76,35,66,91,10,160],[86,8,80,87,-70,250],[94,18,90,92,30,170],[70,42,60,89,-20,120]].map(([x0,y0,x1,y1,r0,r1],i)=>`<span class="kleaf" style="--i:${i};--x0:${x0}%;--y0:${y0}%;--x1:${x1}%;--y1:${y1}%;--r0:${r0}deg;--r1:${r1}deg;left:${x0}%;top:${y0}%"></span>`).join('')}<img class="k12chips" src="${IMG.chips}" alt="" draggable="false">`+
        (C.loot==='harp'?`<img class="k12harp" src="${IMG.harp}" alt="하프" draggable="false">`:`<img class="k12hen" src="${IMG.hen12}" alt="암탉" draggable="false">`)+
        `<button class="k12jack" data-p="3" data-act="k12chop" aria-label="도끼질 하기"><img class="a0" src="${IMG.ax0}" alt="" draggable="false"><img class="a1" src="${IMG.ax1}" alt="" draggable="false"><img class="a2" src="${IMG.ax2}" alt="" draggable="false"><img class="a3" src="${IMG.ax3}" alt="" draggable="false"></button>`+
        (d?'':`<div class="k12seq">${dirs.map((x,i)=>`<button class="k12cap${i?'':' on'}" data-act="k12key" data-i="${i}" data-d="${x}" aria-label="${nm[x]} 방향키"><svg viewBox="0 0 24 24" style="rotate:${rot[x]}deg"><path d="M12 3L20 13H15V21H9V13H4Z" fill="currentColor"/></svg></button>`).join('')}</div>`)+`</div>` } },
    ...(C.loot==='harp'?[{ kind:'scene', img:'k13bg', ar:2, tx:[53,4,38],
      text:'집으로 돌아온 잭이 황금 하프의 줄을 튕기자 아름다운 노래가 흘러나왔어요. 엄마와 할아버지, 동생은 귀를 기울였고, 잭의 가족은 다시는 외롭지도 배고프지도 않게 행복하게 살았어요.',
      fx:()=>nj('mother_happy','k13fam k13mom')+nj('grandfather_stand','k13fam k13old')+nj('girl_receive','k13fam k13girl')+nj('jack_harp_harp_stand','k13fam k13jack')+
        `<button class="k13harp" data-act="k13harp" aria-label="하프 줄 튕기기">${[0,1,2,3,4,5].map(i=>`<span data-i="${i}"></span>`).join('')}</button>` }]:[
    { kind:'scene', img:'k13bg', ar:2, tx:[53,4,38],
      text:'잭과 엄마는 꼭 끌어안았어요. 암탉은 날마다 황금알을 낳아 주었고, 잭과 엄마는 다시는 배고프지 않게 행복하게 살았어요.',
      fx:()=>`<img class="k13hug" src="${IMG.k13hug}" alt="잭과 엄마" draggable="false">`+
        `<img class="k13hen" src="${IMG.hen12}" alt="" draggable="false">`+
        `<button class="k13egg" data-act="k13egg" aria-label="황금알 바구니"><img src="${IMG.eggbk}" alt="" draggable="false"></button>` }]),
    { kind:'fin' }
  ];
}
function jPct(ill,el,fx=.5,fy=.5){ const r=ill.getBoundingClientRect(), b=el.getBoundingClientRect(); return [((b.left+b.width*fx)-r.left)/r.width*100,((b.top+b.height*fy)-r.top)/r.height*100] }
function jFly(ill,key,from,to,{w=3,ms=700,delay=0,end=.4,arc=12,rot=0}={}){ const im=document.createElement('img'); im.className='jfly'; im.src=IMG[key]; im.style.left=from[0]+'%'; im.style.top=from[1]+'%'; im.style.width=w+'%'; ill.appendChild(im);
  const r=ill.getBoundingClientRect(), dx=(to[0]-from[0])/100*r.width, dy=(to[1]-from[1])/100*r.height;
  const a=im.animate([{transform:'translate(-50%,-50%)',opacity:1},{transform:`translate(calc(-50% + ${dx*.5}px),calc(-50% + ${dy*.5-arc/100*r.height}px)) rotate(${rot/2}deg)`,opacity:1,offset:.5},{transform:`translate(calc(-50% + ${dx}px),calc(-50% + ${dy}px)) scale(${end}) rotate(${rot}deg)`,opacity:0}],{duration:ms,delay,easing:'ease-in-out',fill:'both'}); a.onfinish=()=>im.remove() }
function jDirt(ill,x,y,n=8){ for(let k=0;k<n;k++){ const d=document.createElement('span'); d.className='jdirt'; d.style.left=(x-2+Math.random()*4)+'%'; d.style.top=y+'%'; ill.appendChild(d);
  const dx=(Math.random()-.5)*6, up=3+Math.random()*5; d.animate([{transform:'translate(0,0)',opacity:1},{transform:`translate(${dx}cqw,-${up}cqh)`,offset:.45},{transform:`translate(${dx*1.4}cqw,${up*.2}cqh)`,opacity:0}],{duration:650+Math.random()*250,easing:'ease-out'}).onfinish=()=>d.remove() } }
const JACT={
  jtrade(a,ill){ if(state.choice.trade||ill._busy) return; ill._busy=true; const h=jPct(ill,a,.12,.47);
    [0,1,2].forEach(k=>jFly(ill,'jbean',[h[0],h[1]],[35+k*1.2,52],{w:1.8,ms:800,delay:k*160,end:.6,arc:10}));
    try{ miniDing(.2) }catch(e){}
    setTimeout(()=>{ const j=ill.querySelector('.jjack'); if(j) j.dataset.on=1; const c=ill.querySelector('.jcow1'); if(c) c.style.opacity='0';
      a.style.transition='opacity .5s'; a.style.opacity='0'; const oc=ill.querySelector('.joldcow'); if(oc){ oc.style.opacity='1'; setTimeout(()=>{ oc.style.transition='opacity 1.4s, translate 2.6s ease-in'; oc.style.translate='10cqw 0'; oc.style.opacity='0' },1300) }
      applyChoice('trade','yes',null,600) },1000) },
  jchest(a){ const n=(+a.dataset.n+1)%3; a.dataset.n=n; try{ creak() }catch(e){} },
  jbread(a,ill){ if(a.classList.contains('bit')) return; a.classList.add('bit'); const p=jPct(ill,a,.78,.4); jFly(ill,'jcrumb',p,[p[0]+5,p[1]+12],{w:2.4,ms:700,end:.9,arc:6,rot:90}); try{ footstep(.06) }catch(e){} },
  jpiece(a,ill){ if(a.classList.contains('done')) return; a.classList.add('done'); const k=+a.dataset.k; ill.querySelector(`.jpatch[data-k="${k}"]`).classList.add('on');
    const c=jPct(ill,a); jFly(ill,'jtr'+(k+1),c,[[52,38],[63,38],[74,38]][k],{w:[12,11,9][k],ms:900,end:.35,arc:14}); try{ footstep(.12) }catch(e){}
    if(ill.querySelectorAll('.jpiece.done').length===3) setTimeout(()=>ill.classList.add('jready'),900) },
  jvalve(a,ill){ if(!ill.classList.contains('jready')||state.choice.water) return; a.classList.add('spin'); try{ creak() }catch(e){}
    setTimeout(()=>{ ill.querySelector('.jgwat').style.opacity='1'; applyChoice('water','yes',null,900) },700) },
  jpod(a,ill){ if(a.classList.contains('done')) return; a.classList.add('done'); const c=jPct(ill,a); jFly(ill,'jpod',c,[25,63],{w:7,ms:900,end:.3,arc:16,rot:-30}); try{ miniDing(.12) }catch(e){}
    if(ill.querySelectorAll('.jpodb.done').length===3) setTimeout(()=>applyChoice('harvest','yes',null,300),900) }
};
function fnRing(el,ill){ try{ miniDing(.2) }catch(e){} el._n=(el._n||0)+1; const r=ill.getBoundingClientRect(), b=el.getBoundingClientRect();
  const sp=document.createElement('img'); sp.src=IMG.fnp11; sp.className='fnspark'; sp.style.left=((b.right-r.left)/r.width*100)+'%'; sp.style.top=((b.top-r.top)/r.height*100)+'%'; ill.appendChild(sp); setTimeout(()=>sp.remove(),700);
  if(el._n>=3&&!state.choice.fairy){ const f=ill.querySelector('.fnfairy'); if(f) f.classList.add('in'); applyChoice('fairy','yes',null,1400) } }
function fnHarp(i){ try{ AC=AC||new (window.AudioContext||window.webkitAudioContext)(); const t=AC.currentTime, f=[392,440,523.25,587.33,659.25,783.99][i];
  [[1,1],[2,.35],[3,.15]].forEach(([h,l])=>{ const o=AC.createOscillator(), g=AC.createGain(); o.type='triangle'; o.frequency.value=f*h; g.gain.setValueAtTime(0,t); g.gain.linearRampToValueAtTime(.22*l,t+.008); g.gain.exponentialRampToValueAtTime(.0001,t+1.6); o.connect(g).connect(AC.destination); o.start(t); o.stop(t+1.7) }) }catch(e){} }
function k2home(el){ el.classList.add('home'); el.style.left=el.dataset.l+'%'; el.style.top=el.dataset.t+'%'; setTimeout(()=>el.classList.remove('home','used'),450) }
function jNext(ill){ const want=['trowel','bean','can'][ill._js]; ill.querySelectorAll('.jt').forEach(t=>t.classList.toggle('next',t.dataset.tool===want)) }
function jInit(ill){ if(ill._jinit) return; ill._jinit=true; ill._js=0; ill._beans=0; jNext(ill) }
function jNearSoil(ill,el){ const [x,y]=jPct(ill,el); return Math.abs(x-JS.soil[0])<14&&Math.abs(y-JS.holeY)<13 }
function jHome(el){ el.classList.add('home'); el.style.left=el.dataset.l+'%'; el.style.top=el.dataset.t+'%'; setTimeout(()=>el.classList.remove('home'),450) }
function jAct(ill,el){ const t=el.dataset.tool, S=ill.querySelector('.jsoil'), sx=JS.soil[0]-JS.soil[2]/2;
  if(t==='trowel'&&ill._js===0){ ill._js=-1; el.classList.add('home','used'); el.style.left=(JS.soil[0]+2)+'%'; el.style.top=(JS.holeY-7)+'%';
    setTimeout(()=>{ el.classList.remove('home'); el.classList.add('dig'); [0,400,800].forEach(d=>sndTimers.push(setTimeout(()=>{ jDirt(ill,JS.soil[0],JS.holeY); try{ footstep(.12) }catch(e){} },d+150))) },420);
    sndTimers.push(setTimeout(()=>{ S.dataset.s=1 },1000));
    sndTimers.push(setTimeout(()=>{ el.classList.remove('dig'); jHome(el); ill._js=1; jNext(ill); setTimeout(()=>el.classList.remove('used'),450) },1700)); return true }
  if(t==='bean'&&ill._js===1){ const n=ill._beans++; el.classList.add('home','used'); el.style.left=(sx+JS.soil[2]*JS.holes[n])+'%'; el.style.top=JS.holeY+'%';
    setTimeout(()=>{ el.classList.add('drop'); try{ footstep(.05) }catch(e){} },380);
    if(ill._beans>=3){ ill._js=-1; sndTimers.push(setTimeout(()=>{ ill.querySelectorAll('.t-bean').forEach(b=>b.remove()); S.dataset.s=2 },700)); sndTimers.push(setTimeout(()=>{ jDirt(ill,JS.soil[0],JS.holeY,10); try{ footstep(.1) }catch(e){} S.dataset.s=0; ill._js=2; jNext(ill) },1500)) } return true }
  if(t==='can'&&ill._js===2){ ill._js=-1; el.classList.add('home','used'); el.style.left=(JS.soil[0]-3)+'%'; el.style.top=(JS.holeY-13)+'%';
    sndTimers.push(setTimeout(()=>{ el.classList.remove('home'); el.classList.add('pour') },420));
    let k=0; sndTimers.push(setTimeout(()=>{ const iv=setInterval(()=>{ if(!el.isConnected||k++>30){ clearInterval(iv); return } const d=document.createElement('span'); d.className='jdrop'; d.style.left=(JS.soil[0]-8+Math.random()*6)+'%'; d.style.top=(JS.holeY-9)+'%'; ill.appendChild(d);
      d.animate([{transform:'translate(0,0)',opacity:.9},{transform:'translate(.6cqw,6cqh)',opacity:.9,offset:.9},{transform:'translate(.6cqw,6cqh) scale(2,.4)',opacity:0}],{duration:420,easing:'ease-in'}).onfinish=()=>d.remove() },60) },650));
    sndTimers.push(setTimeout(()=>{ S.dataset.s=3 },2100));
    sndTimers.push(setTimeout(()=>{ el.classList.remove('pour'); jHome(el); ill._js=3; jNext(ill); applyChoice('plant','yes',null,400) },2700)); return true }
  return false }
function jStage(ill,n){ if(!ill.isConnected) return; ill.dataset.st=n; const im=ill.querySelector('.jstalk .k'+n); if(im) im.animate([{transform:'scale(.94,.86)'},{transform:'scale(1.02,1.04)',offset:.6},{transform:'none'}],{duration:900,easing:'ease-out'}) }


const SKIPN={egg:'yes',escape:'yes',chase:'yes',descend:'yes',chop:'yes',push:'yes',row:'yes',follow:'yes',cart:'yes',plant:'yes',grow:'yes',climb:'yes',hide:'yes'};
function render(i){
  const id=state.story, s=STORIES[id], pages=pagesFor(id), p=pages[i], total=pages.length;
  const sp=document.createElement('div'); sp.className='spread'; sp.dataset.story=id; sp.dataset.page=i; sp.style.setProperty('--ep',s.ep);
  const val=v=>typeof v==='function'?v():v;
  if(p.kind==='title'||p.kind==='soon'){
    sp.innerHTML=`<div class="page L"><div class="endpaper"></div><div class="plate"><small>나만의 동화</small><b>${s.title}</b></div></div>
      <div class="page R titlepage">${p.kind==='title'
        ?`<h2>${s.title}</h2><p class="sub">조약돌이 빛나는 밤의 이야기</p>${duo()}<button class="go" data-act="next" aria-label="다음 장">${ICON.arrowR}</button>`
        :`<h2>${s.title}</h2><div style="width:9em;margin:2em 0">${s.icon}</div>`}</div>`;
  } else if(p.kind==='scene'){
    sp.classList.add('scene');
    const need=p.need, chosen=need&&state.choice[need];
    const choices = false ? `<div class="choices">${p.opts.map(([v,l,c])=>`<button class="choice" data-choose="${need}:${v}" aria-pressed="${chosen===v}"><svg class="sw" viewBox="0 0 20 20"><circle cx="10" cy="10" r="7" fill="${c}" stroke="#8a755c" stroke-width="1.2"/></svg>${l}</button>`).join('')}</div>` : '';
    sp.innerHTML=`<div class="ill${p.dark?' darkscene':''}${p.dim?' dim':''}${p.night?' nightfall':''}${p.dawn?' dawn':''}" ${p.need&&state.choice[p.need]?`data-pick="${state.choice[p.need]}"`:''} style="${p.ar?'--ar:'+p.ar:''}">${p.img?`<img class="base" src="${IMG[p.img]}" alt="" draggable="false">`:''}${p.fx?p.fx():''}</div>
      <div class="storytext ${p.dark?'dark':''}" style="left:${p.tx[0]}%;top:${p.tx[1]}%;width:${p.tx[2]}%"><p>${val(p.text)}</p>${choices}</div>
      ${i>0?`<button class="pnav prev" data-act="prev" aria-label="이전 장">${ICON.arrowL}</button>`:''}
      ${((need&&SKIPN[need]&&!chosen)||(p.longanim&&!(need&&chosen)))?`<button class="skipbtn" data-act="skip">건너뛰기 ›</button>`:''}
      ${(i<pages.length-1||(need&&!chosen))?`<button class="pnav next" data-act="next" aria-label="다음 장" ${need&&!chosen?'disabled':''}>${ICON.arrowR}</button>`:''}`;
  } else if(p.kind==='fin'){
    sp.classList.add('fin');
    const strip=h=>{ const d=document.createElement('div'); d.innerHTML=h; return d.textContent.trim() };
    const story=pages.slice(0,i).filter(q=>q.kind==='scene').map(q=>strip(val(q.text))).filter(Boolean);
    sp.innerHTML=`<div class="page L"><div class="finart"><span class="finpic" style="background-image:url(${IMG[state.story==='jack'?'k13bg':'bg1']})"></span></div><p class="crbtns"><button data-act="restart">처음부터 다시 읽기</button><span aria-hidden="true">·</span><button data-act="close">메인으로</button></p></div>
      <div class="page R"><div class="credits" tabindex="0" aria-label="지금까지의 이야기"><div class="crin">
        <p class="crt">${s.title}</p><p class="crsub">내가 고른 이야기</p>
        ${story.map(t=>`<p class="crp">${t}</p>`).join('')}
        <p class="crend">끝</p>
      </div></div></div>
      <button class="pnav prev" data-act="prev" aria-label="이전 장">${ICON.arrowL}</button>`;
  } else if(p.kind==='end'){
    const C=state.choice;
    const art=p.type==='candy'
      ?`<div class="endart candy">${[[12,18],[30,30],[70,14],[86,34],[50,10],[20,48]].map(([x,y],k)=>`<span class="tw candyspark" style="left:${x}%;top:${y}%;width:1.2em;--dl:${-k*.5}s">${ICON.star}</span>`).join('')}
         <svg class="house" viewBox="0 0 100 100"><path d="M10 50 50 14l40 36v44H10z" fill="#c98a52"/><path d="M4 52 50 10l46 42-6 5L50 22 10 57z" fill="#f6d3e2"/><path d="M4 52 50 10l46 42" fill="none" stroke="#e97aa6" stroke-width="5" stroke-dasharray="6 6"/><rect x="40" y="64" width="20" height="30" rx="10" fill="#7a4520"/><rect x="18" y="58" width="16" height="14" rx="2" fill="#bfe3f7"/><rect x="66" y="58" width="16" height="14" rx="2" fill="#bfe3f7"/><circle cx="26" cy="84" r="5" fill="#ff8fb7"/><circle cx="76" cy="84" r="5" fill="#ffd36b"/></svg>${duo()}</div>`
      :`<div class="endart home"><span class="sun"></span>${duo()}</div>`;
    sp.innerHTML=`<div class="page L">${art}</div>
      <div class="page R"><div class="endtext"><h3>${p.h}</h3><p>${p.text}</p>
      <div class="btns"><button class="btn main" data-act="restart">처음부터 다시 읽기</button><button class="btn" data-act="close">메인으로</button></div></div></div>`;
  }
  return sp;
}

/* ---------- reader ---------- */
const reader=$('#reader'), book=$('#book'), travel=$('#travel');
function dots(){const n=pagesFor(state.story).length;$('#dots').innerHTML=Array.from({length:n},(_,k)=>`<i class="${k===state.page?'on':''}"></i>`).join('')}
function coverHTML(id){const s=STORIES[id];if(id==='jack') return `<div class="cover"><small>나만의 동화</small><div class="oval">${s.icon.replace('<svg ','<svg class="bg" ')}<img class="cvj" src="${NIMG.jack_base_stand}" alt="" draggable="false"></div><h2>${s.title}</h2></div>`;if(id==='hansel') return `<div class="cover art"><img src="${IMG.coverH}" alt="헨젤과 그레텔 표지" draggable="false"></div>`;return `<div class="cover"><small>나만의 동화</small><div class="oval">${id==='hansel'?duo():s.icon}</div><h2>${s.title}</h2></div>`}

function openStory(id,spine){
  if(state.busy) return; state.busy=true;
  state.story=id; state.page=0; state.choice={};
  const s=STORIES[id];
  book.style.setProperty('--cover',s.cover);
  book.innerHTML=''; book.classList.add('closed','boardR');
  const sp=render(0); sp.classList.add('clip'); sp.style.visibility='hidden'; book.appendChild(sp);
  const fc=document.createElement('div'); fc.className='flip-cover';
  fc.innerHTML=`<div class="face front">${coverHTML(id)}<div class="shade"></div></div><div class="face back" style="--ep:${s.ep}"></div>`;
  { const bk=fc.querySelector('.back'); bk.appendChild(half(render(0),'L')); const sh=document.createElement('div'); sh.className='shade'; bk.appendChild(sh); }
  book.appendChild(fc);
  reader.hidden=false; dots(); reader.style.transition='none'; requestAnimationFrame(()=>{ reader.classList.add('on'); requestAnimationFrame(()=>{ reader.style.transition='' }) });
  const r=spine.getBoundingClientRect();
  requestAnimationFrame(()=>{
    const br=fc.getBoundingClientRect();
    const dx=(r.left+r.width/2)-(br.left+br.width/2), dy=(r.top+r.height/2)-(br.top+br.height/2), sc=r.height/br.height;
    const a=travel.animate([{transform:`translate(${dx}px,${dy}px) scale(${sc}) rotateY(75deg)`,opacity:1},{transform:'none',opacity:1}],{duration:reduced?1:750,easing:'cubic-bezier(.2,.8,.2,1)'});
    a.onfinish=()=>{
      setTimeout(()=>{
        book.classList.remove('closed');
        const f=fc.animate([{transform:'rotateY(0)'},{transform:'rotateY(-180deg)'}],{duration:reduced?1:1000,easing:'cubic-bezier(.45,.05,.3,1)',fill:'forwards'});
        sp.style.visibility='';
        fc.querySelector('.front .shade').animate([{opacity:0},{opacity:.6}],{duration:reduced?1:1000,fill:'forwards'});
        fc.querySelector('.back .shade').animate([{opacity:.6},{opacity:0}],{duration:reduced?1:1000,fill:'forwards'});
        f.onfinish=()=>{fc.remove();sp.classList.remove('clip');book.classList.add('snap');book.classList.remove('boardR');requestAnimationFrame(()=>requestAnimationFrame(()=>book.classList.remove('snap'))); state.busy=false;focusNav()};
      },reduced?0:200);
    };
  });
}
function closeToBack(){
  if(state.busy||reader.hidden) return; state.busy=true;
  const sp=book.querySelector(':scope > .spread'); if(!sp){ state.busy=false; return }
  const fl=document.createElement('div'); fl.className='flip-cover backflip';
  fl.innerHTML=`<div class="face front"></div><div class="face back"><div class="cover art backcov"></div><div class="shade"></div></div>`;
  const fr=fl.querySelector('.front'); fr.appendChild(half(sp.cloneNode(true),'R')); const sh=document.createElement('div'); sh.className='shade'; fr.appendChild(sh);
  sp.style.clipPath='inset(0 50% 0 0)';
  book.appendChild(fl);
  sp.querySelector('.page.L')&&sp.animate([{opacity:1},{opacity:1,offset:.55},{opacity:0}],{duration:reduced?1:1200,fill:'forwards'});
  const D=reduced?1:1200, E='cubic-bezier(.45,.05,.3,1)';
  const f=fl.animate([{transform:'rotateY(0)'},{transform:'rotateY(-180deg)'}],{duration:D,easing:E,fill:'forwards'});
  fr.querySelector('.shade').animate([{opacity:0},{opacity:.6}],{duration:D,fill:'forwards'});
  fl.querySelector('.back .shade').animate([{opacity:.6},{opacity:0}],{duration:D,fill:'forwards'});
  sndTimers.push(setTimeout(()=>{ try{ footstep(.2) }catch(e){} },D*.85));
  book.classList.add('cbinstant');
  f.onfinish=()=>{ sp.style.visibility='hidden'; book.classList.add('closedback'); setTimeout(()=>{ state.busy=false; closeBook() },reduced?0:1700) };
}
function closeBook(){ if(typeof sndTimers!=='undefined'){ sndTimers.forEach(clearTimeout); sndTimers=[] }
  reader.classList.remove('on');
  book.classList.remove('boardR');
  setTimeout(()=>book.classList.remove('closedback','cbinstant'),360);
  setTimeout(()=>{reader.hidden=true;book.innerHTML='';state.busy=false},350);
}
function half(spread,show,at){const h=document.createElement('div');h.className=`half show-${show}${at?' at-'+at:''}`;h.appendChild(spread);return h}
function focusNav(){const n=book.querySelector(':scope > .spread .pnav.next:not(:disabled), :scope > .spread .go');n&&n.focus({preventScroll:true})}
function canGo(to){
  const pages=pagesFor(state.story);
  if(state.busy||to<0||to>=pages.length||to===state.page) return false;
  if(to>state.page){const p=pages[state.page]; if(p.need&&!state.choice[p.need]) return false}
  return true;
}
const easeIO=k=>k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2, easeO=k=>1-Math.pow(1-k,3);
function prepFlip(to){
  if(!canGo(to)) return null;
  const dir=to>state.page?1:-1; state.busy=true;
  const old=book.querySelector(':scope > .spread'); const neu=render(to);
  const oA=old.cloneNode(true), oB=old.cloneNode(true), nC=neu.cloneNode(true);
  old.replaceWith(neu);
  const stat=half(oA,dir>0?'L':'R',dir>0?'L':'R'); stat.classList.add('static-half'); book.appendChild(stat);
  const fl=document.createElement('div'); fl.className='flipper '+(dir>0?'fwd':'bwd');
  const front=document.createElement('div'); front.className='face front'; front.appendChild(half(oB,dir>0?'R':'L'));
  const back=document.createElement('div'); back.className='face back'; back.appendChild(half(nC,dir>0?'L':'R'));
  [front,back].forEach(f=>{const sh=document.createElement('div');sh.className='shade';f.appendChild(sh)});
  fl.append(front,back); book.appendChild(fl);
  const fs=front.lastChild, bs=back.lastChild;
  const f={dir,p:0,
    set(p){this.p=p; fl.style.transform=`rotateY(${-dir*180*p}deg)`; fs.style.opacity=Math.min(1,p*2)*.7; bs.style.opacity=(p<.5?.7:(1-p)*1.4)},
    end(commit,fromDrag){
      const p0=this.p, p1=commit?1:0, dur=reduced?1:Math.max(220,Math.abs(p1-p0)*950), t0=performance.now(), ease=fromDrag?easeO:easeIO;
      const step=now=>{const k=Math.min(1,(now-t0)/dur); this.set(p0+(p1-p0)*ease(k)); if(k<1) requestAnimationFrame(step); else done()};
      const done=()=>{fl.remove();stat.remove(); if(commit){ if(to<state.page) forgetAfter(to); state.page=to; pageShown() } else neu.replaceWith(old); dots(); state.busy=false; focusNav()};
      requestAnimationFrame(step);
    }};
  f.set(0); return f;
}
function forgetAfter(to){ const P=pagesFor(state.story); P.forEach((p,i)=>{ if(i>to&&p&&p.need) delete state.choice[p.need] }); }
function go(to){
  if(reduced){ if(!canGo(to)) return; if(to<state.page) forgetAfter(to); const old=book.querySelector(':scope > .spread'); old.replaceWith(render(to)); state.page=to; dots(); focusNav(); pageShown(); return }
  const f=prepFlip(to); if(f) f.end(true,false);
}
function shakeChoices(){const il=book.querySelector(':scope > .spread .ill'); if(il) il.classList.add('idle');book.querySelectorAll(':scope > .spread .hs[data-choose]').forEach(h=>{h.classList.remove('blink'); void h.offsetWidth; h.classList.add('blink')})}

/* ---------- sound: synthesized footsteps & door creak (no audio files needed) ---------- */
let AC=null, sndTimers=[];
addEventListener('pointerdown',()=>{ try{ AC=AC||new (window.AudioContext||window.webkitAudioContext)(); if(AC.state==='suspended') AC.resume() }catch(e){} },{capture:true});
function noiseBuf(){ const b=AC.createBuffer(1,AC.sampleRate*.3,AC.sampleRate), d=b.getChannelData(0); for(let i=0;i<d.length;i++) d[i]=(Math.random()*2-1)*Math.pow(1-i/d.length,2); return b }
function footstep(vol){
  if(!AC) return; const t=AC.currentTime;
  const n=AC.createBufferSource(); n.buffer=noiseBuf(); const f=AC.createBiquadFilter(); f.type='lowpass'; f.frequency.value=650; const g=AC.createGain();
  g.gain.setValueAtTime(0,t); g.gain.linearRampToValueAtTime(vol,t+.008); g.gain.exponentialRampToValueAtTime(.001,t+.22);
  n.connect(f).connect(g).connect(AC.destination); n.start(t); n.stop(t+.3);
  const o=AC.createOscillator(); o.type='sine'; o.frequency.setValueAtTime(110,t); o.frequency.exponentialRampToValueAtTime(55,t+.12);
  const og=AC.createGain(); og.gain.setValueAtTime(vol*.9,t); og.gain.exponentialRampToValueAtTime(.001,t+.16); o.connect(og).connect(AC.destination); o.start(t); o.stop(t+.2);
}
function creak(){
  if(!AC) return; const t=AC.currentTime, o=AC.createOscillator(), f=AC.createBiquadFilter(), g=AC.createGain(), lfo=AC.createOscillator(), lg=AC.createGain();
  o.type='sawtooth'; o.frequency.setValueAtTime(140,t); o.frequency.linearRampToValueAtTime(95,t+1.1);
  lfo.frequency.value=22; lg.gain.value=18; lfo.connect(lg).connect(o.frequency);
  f.type='bandpass'; f.frequency.value=900; f.Q.value=6;
  g.gain.setValueAtTime(0,t); g.gain.linearRampToValueAtTime(.12,t+.15); g.gain.linearRampToValueAtTime(.08,t+.8); g.gain.linearRampToValueAtTime(0,t+1.2);
  o.connect(f).connect(g).connect(AC.destination); o.start(t); lfo.start(t); o.stop(t+1.25); lfo.stop(t+1.25);
}
function bellChime(){
  try{ AC=AC||new (window.AudioContext||window.webkitAudioContext)(); if(AC.state==='suspended') AC.resume() }catch(e){ return }
  // a soft hall reverb (no slap-back echo, so it doesn't sound like a phone)
  if(!AC._bellRev){
    const len=AC.sampleRate*3.2, ir=AC.createBuffer(2,len,AC.sampleRate);
    for(let ch=0;ch<2;ch++){ const d=ir.getChannelData(ch); for(let n=0;n<len;n++){ const x=n/len; d[n]=(Math.random()*2-1)*Math.pow(1-x,3.2)*(n<AC.sampleRate*.012?n/(AC.sampleRate*.012):1) } }
    const cv=AC.createConvolver(); cv.buffer=ir; const wet=AC.createGain(); wet.gain.value=.32; cv.connect(wet).connect(AC.destination);
    AC._bellRev=cv;
  }
  const out=AC.createGain(); out.gain.value=.42;
  const warm=AC.createBiquadFilter(); warm.type='lowpass'; warm.frequency.value=3800; warm.Q.value=.3;
  out.connect(warm); warm.connect(AC.destination); warm.connect(AC._bellRev);
  const strike=(t0,vel)=>{
    const f=392;   // prime partial (G4): a bronze bell — "댕~"
    // [ratio to prime, level, decay seconds, beat Hz] — hum, prime, tierce, quint, nominal and the upper bronze partials
    [[.5,.30,9,.35],[1,.34,7,.6],[1.2,.20,5.5,.9],[1.5,.10,4,.7],[2,.26,4.5,1.1],[2.5,.08,3,1.3],[2.67,.07,2.6,1.6],[3,.06,2.2,1.4],[4.07,.05,1.4,2],[5.2,.03,.9,2.4],[6.3,.02,.6,3]].forEach(([r,v,d,bt])=>{
      [0,bt].forEach((det,k)=>{   // a slightly detuned twin -> the slow "wah-wah" swell of a real bell
        const o=AC.createOscillator(), g=AC.createGain(); o.type='sine'; o.frequency.value=f*r+det;
        const a=v*vel*(k?.55:1);
        g.gain.setValueAtTime(0,t0); g.gain.linearRampToValueAtTime(a,t0+.006);
        g.gain.exponentialRampToValueAtTime(a*.45,t0+.18);           // quick drop after the strike
        g.gain.exponentialRampToValueAtTime(.00008,t0+d);            // then the long hum
        o.connect(g).connect(out); o.start(t0); o.stop(t0+d+.05);
      });
    });
    // the wooden striker's soft knock: a short, low-passed thump instead of a bright tick
    const nb=AC.createBuffer(1,AC.sampleRate*.06,AC.sampleRate), nd=nb.getChannelData(0); for(let n=0;n<nd.length;n++) nd[n]=(Math.random()*2-1)*Math.pow(1-n/nd.length,4);
    const ns=AC.createBufferSource(); ns.buffer=nb; const bp=AC.createBiquadFilter(); bp.type='bandpass'; bp.frequency.value=900; bp.Q.value=1.2;
    const ng=AC.createGain(); ng.gain.value=.35*vel; ns.connect(bp).connect(ng).connect(out); ns.start(t0);
  };
  const t=AC.currentTime+.02; strike(t,1); strike(t+2.2,.6);
}
let kd=null;
function keyCage(ill){ return ill.querySelector('.cage17') }
function overCage(ill,x,y){ const c=keyCage(ill); if(!c) return false; const r=c.getBoundingClientRect(); return x>r.left+r.width*.08&&x<r.right-r.width*.05&&y>r.top+r.height*.1&&y<r.bottom-r.height*.05 }
const LOCK17=[23.5,59.5]; // 새 우리 그림의 자물쇠 자리
function unlockCage(ill,k){
  if(state.choice.free||ill._walking) return;
  const g=ill.querySelector('.chr2[aria-label="그레텔"]');
  if(g&&!k._walked){ ill._walking=true; k._walked=true;
    k.classList.remove('held','flying','home'); k.style.transition='opacity .25s'; k.style.opacity='0'; k.style.pointerEvents='none';
    const c=keyCage(ill); if(c) c.classList.remove('target');
    swapToSpr(g,'gkey',4,{dur:.9,k:1.02});
    g.style.transition='left 1.9s linear'; g.style.left='29%';
    for(let i=0;i<6;i++) sndTimers.push(setTimeout(()=>footstep(.12),i*310));
    sndTimers.push(setTimeout(()=>{ unSpr(g); ill._walking=false; k.style.left=LOCK17[0]+'%'; k.style.top=LOCK17[1]+'%'; k.style.opacity=''; unlockCage(ill,k) },1950));
    return }
  /* 열쇠는 자물쇠 구멍에 꽂힌 뒤 돌아가며 사라져요 */
  k.classList.remove('held','home'); k.classList.add('flying'); k.style.left=LOCK17[0]+'%'; k.style.top=LOCK17[1]+'%';
  setTimeout(()=>{ k.classList.remove('flying'); k.classList.add('used') },380);
  try{ footstep(.25) }catch(e){}
  setTimeout(()=>{
    state.choice.free='yes'; ill.dataset.pick='yes'; ill.classList.add('unlocked');
    const c=keyCage(ill); if(c){ c.classList.remove('target'); c.classList.add('gone') }
    const o=ill.querySelector('.cageopen17'); if(o) o.classList.add('on');
    try{ creak() }catch(e){}
    const cur=book.querySelector(':scope > .spread'), p=pagesFor(state.story)[state.page];
    const tp=cur.querySelector('.storytext p'); if(tp){ tp.innerHTML=p.text(); readAlong(true) }
    const nxb=cur.querySelector('.pnav.next'); if(nxb){ nxb.disabled=false; nxb.hidden=!(state.page<pagesFor(state.story).length-1) }
    const g=cur.querySelector('.chr2[aria-label="그레텔"]'); if(g) setPose(g,IMG.g_basket2,true);
  },880);
}
function keyToCage(ill,k){
  k.classList.add('held','flying');
  k.style.left=LOCK17[0]+'%'; k.style.top=LOCK17[1]+'%';
  setTimeout(()=>unlockCage(ill,k),780);
}
book.addEventListener('pointerdown',e=>{
  const k=e.target.closest('.key17'); if(!k||k.classList.contains('used')||state.busy) return;
  e.preventDefault();
  const ill=k.closest('.ill');
  kd={k,ill,r:ill.getBoundingClientRect(),x0:e.clientX,y0:e.clientY,l0:parseFloat(k.style.left),t0:parseFloat(k.style.top),moved:false,id:e.pointerId};
  try{ k.setPointerCapture(e.pointerId) }catch(err){}
  k.classList.remove('home'); k.classList.add('held');
});
window.addEventListener('pointermove',e=>{
  if(!kd||e.pointerId!==kd.id) return;
  const dx=e.clientX-kd.x0, dy=e.clientY-kd.y0;
  if(!kd.moved&&Math.hypot(dx,dy)<6) return;
  kd.moved=true;
  kd.k.style.left=(kd.l0+dx/kd.r.width*100)+'%'; kd.k.style.top=(kd.t0+dy/kd.r.height*100)+'%';
  const c=keyCage(kd.ill); if(c) c.classList.toggle('target',overCage(kd.ill,e.clientX,e.clientY));
});
const keyUp=e=>{
  if(!kd||e.pointerId!==kd.id) return; const {k,ill,moved,l0,t0}=kd; kd=null;
  if(!moved){ k.classList.remove('home'); k.classList.add('held'); setTimeout(()=>{ k.classList.remove('held'); k.classList.add('home') },420); return }
  if(overCage(ill,e.clientX,e.clientY)){ unlockCage(ill,k); return }
  const c=keyCage(ill); if(c) c.classList.remove('target');
  k.classList.remove('held'); k.classList.add('home'); k.style.left=l0+'%'; k.style.top=t0+'%';
};
window.addEventListener('pointerup',keyUp); window.addEventListener('pointercancel',keyUp);
book.addEventListener('keydown',e=>{ const k=e.target.closest&&e.target.closest('.key17'); if(k&&(e.key==='Enter'||e.key===' ')){ e.preventDefault(); keyToCage(k.closest('.ill'),k) } });
/* ---------- direct manipulation: drag objects in the picture ---------- */
const clamp01=v=>Math.max(0,Math.min(1,v));
function miniDing(v=.25){ try{ AC=AC||new (window.AudioContext||window.webkitAudioContext)(); const t=AC.currentTime;
  [[784,1],[1176,.4],[1568,.25]].forEach(([f,l])=>{ const o=AC.createOscillator(), g=AC.createGain(); o.type='sine'; o.frequency.value=f; g.gain.setValueAtTime(0,t); g.gain.linearRampToValueAtTime(v*l*.35,t+.005); g.gain.exponentialRampToValueAtTime(.0001,t+.9); o.connect(g).connect(AC.destination); o.start(t); o.stop(t+1) }) }catch(e){} }
function spring(el,prop,val,ms=380){ el.style.transition=`${prop} ${ms}ms cubic-bezier(.3,1.35,.5,1)`; el.style[prop]=val; setTimeout(()=>{ el.style.transition='' },ms+30) }
const DRAG={
  k9:{
    can:()=>!state.choice.escape&&!!state.choice.loot,
    start(d){ d.el.style.transition='none' },
    move(d,dx,dy){ d.el.style.translate=`${dx*d.r.width}px ${dy*d.r.height*.3}px` },
    end(d){ this.auto(d.el,d.ill) },
    tap(d){ this.auto(d.el,d.ill) },
    auto(el,ill){ if(state.choice.escape||ill._escaping) return; ill._escaping=true; el.style.pointerEvents='none'; el.style.translate='0 0';
      const key=state.choice.loot==='harp'?'jack_harp_harp_':'jack_hen_hen_';
      el.innerHTML='<span class="nc4 jk-exit-walk" style="--d:.64s">'+['stand','step','run','step'].map(x=>`<img src="${NIMG[key+x]}" alt="">`).join('')+'</span>';
      const r=ill.getBoundingClientRect();
      el.animate([{transform:'translate(0,0)',opacity:1},{transform:`translate(${-r.width*.105}px,${-r.height*.17}px) scale(.82)`,opacity:1,offset:.85},{transform:`translate(${-r.width*.105}px,${-r.height*.17}px) scale(.82)`,opacity:0}],{duration:1500,easing:'ease-in-out',fill:'forwards'});
      [0,360,720,1080].forEach(ms=>sndTimers.push(setTimeout(()=>{if(ill.isConnected)try{footstep(.10)}catch(e){}},ms)));
      sndTimers.push(setTimeout(()=>{if(ill.isConnected)applyChoice('escape','yes',null,0)},1500)) }
  },
  k10:{
    can:()=>!state.choice.chase,
    start(d){ d.el.style.transition='none' },
    move(d,dx){ d.el.style.translate=`${dx*d.r.width}px 0` },
    end(d){ this.auto(d.el,d.ill) },
    tap(d){ this.auto(d.el,d.ill) },
    auto(el,ill){ if(state.choice.chase||ill._chasing) return; ill._chasing=true; el.style.pointerEvents='none'; el.style.translate='0 0'; const g=ill.querySelector('.k10giant'); if(g) g.classList.add('stop');
      el.animate([{transform:'translateX(0)',opacity:1},{transform:'translateX(-22cqw)',opacity:1,offset:.85},{transform:'translateX(-22cqw)',opacity:0}],{duration:1100,easing:'ease-in',fill:'forwards'});
      try{footstep(.2)}catch(e){} sndTimers.push(setTimeout(()=>{if(ill.isConnected)applyChoice('chase','yes',null,0)},1100)) }
  },
  k11:{
    can:()=>!state.choice.descend,
    start(d){ d.c=d.ill.querySelector('.k11'); d.q0=+d.c.style.getPropertyValue('--q')||0; d.j=d.c.querySelector('.k11jack'); d.step=Math.round(d.q0*16) },
    move(d,dx,dy){ const q=Math.max(0,Math.min(1,d.q0+dy*1.9)); d.c.style.setProperty('--q',q); const st=Math.floor(q*16); if(st!==d.step){ d.step=st; d.j.dataset.f=st%4; try{ footstep(.05) }catch(e){} } if(q>=1) this.auto(null,d.ill) },
    end(){}, tap(d){ d.j.dataset.f=(+d.j.dataset.f+1)%4 },
    auto(el,ill){ if(state.choice.descend) return; const c=ill.querySelector('.k11'); c.classList.add('glide'); c.style.setProperty('--q',1); const pad=ill.querySelector('.k11pad'); if(pad) pad.remove(); try{ footstep(.3) }catch(e){} applyChoice('descend','yes',null,700) }
  },
  fnbell:{
    can:()=>!state.choice.fairy,
    start(d){ d.sg=0; d.last=0 },
    move(d,dx){ const r=Math.max(-38,Math.min(38,dx*900)); d.el.style.rotate=r+'deg'; const sg=Math.sign(Math.round(dx*60)); if(sg&&sg!==d.sg){ d.sg=sg; fnRing(d.el,d.ill) } },
    end(d){ spring(d.el,'rotate','0deg',500) },
    tap(d){ d.el.animate([{rotate:'0deg'},{rotate:'-26deg'},{rotate:'22deg'},{rotate:'-12deg'},{rotate:'0deg'}],{duration:700,easing:'ease-out'}); fnRing(d.el,d.ill) },
    auto(el,ill){ for(let i=0;i<3;i++) setTimeout(()=>fnRing(el,ill),i*350) }
  },
  fncart:{
    can:()=>!state.choice.cart,
    start(d){ d.c=d.ill.querySelector('.fncart'); d.x0=+d.c.style.getPropertyValue('--x')||0; d.c.classList.add('push') },
    move(d,dx){ const x=Math.max(0,Math.min(1,d.x0+dx*3)); d.c.style.setProperty('--x',x); if(x>=1) this.auto(null,d.ill) },
    end(d){ d.c.classList.remove('push') },
    tap(d){ d.c.animate([{translate:'0 0'},{translate:'.6cqw 0'},{translate:'0 0'}],{duration:400}) },
    auto(el,ill){ if(state.choice.cart) return; const c=ill.querySelector('.fncart'); c.classList.add('glide'); c.style.setProperty('--x',1); const p=ill.querySelector('.fnpush'); if(p) p.remove(); try{ creak() }catch(e){} applyChoice('cart','yes',null,900) }
  },
  k7:{
    can:(el)=>!state.choice.hide&&el.classList.contains('ready'),
    start(d){ d.el.style.transition='none' },
    move(d,dx,dy,e){ d.el.style.translate=`${dx*d.r.width}px ${dy*d.r.height}px`; const c=d.ill.querySelector('.k7chest').getBoundingClientRect(); d.over=e.clientX>c.left&&e.clientX<c.right&&e.clientY>c.top-c.height*.5&&e.clientY<c.bottom; d.ill.querySelector('.k7chest').classList.toggle('near',d.over) },
    end(d){ d.ill.querySelector('.k7chest').classList.remove('near'); if(d.over) this.auto(d.el,d.ill); else spring(d.el,'translate','0 0') },
    tap(d){ d.el.animate([{translate:'0 0'},{translate:'0 -1.2cqh'},{translate:'0 0'}],{duration:360}) },
    auto(el,ill){ if(state.choice.hide||ill._hiding) return; ill._hiding=true;
      const c=ill.querySelector('.k7chest'); const L0=(()=>{ const r=ill.getBoundingClientRect(), b=el.getBoundingClientRect(); return (b.left-r.left)/r.width*100 })(); el.style.transition='none'; el.style.visibility='hidden'; el.style.pointerEvents='none'; c.style.pointerEvents='none';
      const w=document.createElement('span'); w.className='nc4 k7pose'; w.style.cssText='display:block;left:'+L0+'%;bottom:9%;height:46.5%;aspect-ratio:.911;--d:.56s;transition:left .9s linear'; w.innerHTML=['jack_walk_walk_1','jack_walk_walk_2','jack_walk_walk_3','jack_walk_walk_2'].map(k=>`<img src="${NIMG[k]}" alt="">`).join(''); ill.appendChild(w);
      const T=(ms,f)=>sndTimers.push(setTimeout(()=>{ if(ill.isConnected) f() },ms));
      const h=book.querySelector(':scope > .spread .hintline'); if(h) h.remove();
      try{ footstep(.12) }catch(e){}
      requestAnimationFrame(()=>requestAnimationFrame(()=>{ w.style.left=((c.getBoundingClientRect().left-ill.getBoundingClientRect().left)/ill.getBoundingClientRect().width*100-7)+'%' }));
      [300,600].forEach(t=>T(t,()=>{ try{ footstep(.1) }catch(e){} }));
      T(880,()=>{ w.remove(); c.dataset.s=1 });
      T(1000,()=>{ c.dataset.s=0; try{ footstep(.3) }catch(e){} applyChoice('hide','yes',null,400) }) }
  },
  k5:{
    can:()=>!state.choice.climb,
    start(d){ d.c=d.ill.querySelector('.k5'); d.c.classList.remove('glide'); d.p0=+d.c.style.getPropertyValue('--p')||0; d.j=d.c.querySelector('.k5jack'); d.step=Math.floor(d.p0*16) },
    move(d,dx,dy){ if(state.choice.climb) return; const p=Math.max(0,Math.min(1,d.p0-dy*1.9)); d.c.style.setProperty('--p',p); const st=Math.floor(p*16); if(st!==d.step){ d.step=st; d.j.dataset.f=((st%4)+4)%4; try{ footstep(.05) }catch(e){} } if(p>=.999&&!state.choice.climb) applyChoice('climb','yes',null,700) },
    end(){}, tap(d){ d.j.dataset.f=(+d.j.dataset.f+1)%4 },
    auto(el,ill){ const c=ill.querySelector('.k5'); c.classList.add('glide'); c.style.setProperty('--p',1); if(!state.choice.climb) applyChoice('climb','yes',null,700) }
  },
  k2:{
    can:(el,ill)=>!state.choice.plant&&!el.classList.contains('used'),
    start(d){ d.l0=parseFloat(d.el.style.left); d.t0=parseFloat(d.el.style.top); d.el.classList.remove('home'); d.el.classList.add('held') },
    move(d,dx,dy,e){ d.el.style.left=(d.l0+dx*100)+'%'; d.el.style.top=(d.t0+dy*100)+'%'; const b=d.ill.querySelector('.k2bed').getBoundingClientRect(); d.over=e.clientX>b.left&&e.clientX<b.right&&e.clientY>b.top-b.height*(d.el.dataset.tool==='can'?1.4:.4)&&e.clientY<b.bottom; d.ill.querySelector('.k2bed').classList.toggle('near',d.over) },
    end(d){ d.el.classList.remove('held'); d.ill.querySelector('.k2bed').classList.remove('near'); if(!(d.over&&this.act(d.el,d.ill))) k2home(d.el) },
    tap(d){ d.el.classList.remove('held'); d.el.animate([{translate:'0 0'},{translate:'0 -1.2cqh'},{translate:'0 0'}],{duration:360,easing:'ease-out'}) },
    auto(el,ill){ if(!this.act(el,ill)) k2home(el) },
    act(el,ill){ const bed=ill.querySelector('.k2bed'), n=ill._k2n||0;
      if(el.dataset.tool==='bean'){ if(n>=3) return false; ill._k2n=n+1; const x=[50.8,58,65.5][n];
        el.classList.add('home','used'); el.style.left=x+'%'; el.style.top='77.5%';
        setTimeout(()=>{ el.classList.add('sink'); try{ jDirt(ill,x,77,6); footstep(.06) }catch(e){} },420); setTimeout(()=>el.remove(),900);
        if(n+1===3) setTimeout(()=>ill.classList.add('k2ready'),900); return true }
      if(el.dataset.tool==='can'){ if(n<3) return false; el.classList.add('home','used'); el.style.left='70%'; el.style.top='62%'; ill.classList.remove('k2ready');
        setTimeout(()=>{ el.classList.remove('home'); el.classList.add('pour') },420);
        let k=0; sndTimers.push(setTimeout(()=>{ const iv=setInterval(()=>{ if(!el.isConnected||k++>30){ clearInterval(iv); return } const dr=document.createElement('span'); dr.className='jdrop'; dr.style.left=(62+Math.random()*6)+'%'; dr.style.top='66%'; ill.appendChild(dr);
          dr.animate([{transform:'translate(0,0)',opacity:.9},{transform:'translate(-.4cqw,9cqh)',opacity:.9,offset:.9},{transform:'translate(-.4cqw,9cqh) scale(2,.4)',opacity:0}],{duration:460,easing:'ease-in'}).onfinish=()=>dr.remove() },55) },650));
        [1,2,3].forEach((s2,i)=>sndTimers.push(setTimeout(()=>{ bed.dataset.s=s2; try{ miniDing(.08) }catch(e){} },2300+i*450)));
        sndTimers.push(setTimeout(()=>{ el.classList.remove('pour'); el.classList.add('rest'); k2home(el); applyChoice('plant','yes',null,400) },3500)); return true }
      return false }
  },
  k1beans:{
    can:()=>!state.choice.trade,
    start(d){ d.l0=parseFloat(d.el.style.left); d.t0=parseFloat(d.el.style.top); d.g=d.ill.querySelector('.k1g').getBoundingClientRect(); d.el.classList.add('held'); d.el.classList.remove('home') },
    move(d,dx,dy,e){ d.el.style.left=(d.l0+dx*d.r.width/d.g.width*100)+'%'; d.el.style.top=(d.t0+dy*d.r.height/d.g.height*100)+'%';
      const j=d.ill.querySelector('.jk1').getBoundingClientRect(); d.over=e.clientX<j.right+j.width*.3&&e.clientX>j.left-j.width*.2&&e.clientY>j.top&&e.clientY<j.bottom; d.ill.querySelector('.k1g').classList.toggle('near',d.over) },
    end(d){ d.el.classList.remove('held'); d.ill.querySelector('.k1g').classList.remove('near'); if(d.over) this.auto(d.el,d.ill); else { d.el.classList.add('home'); d.el.style.left=d.l0+'%'; d.el.style.top=d.t0+'%' } },
    tap(d){ d.el.classList.remove('held'); d.el.animate([{translate:'0 0'},{translate:'0 -1.4cqh'},{translate:'0 0'}],{duration:380,easing:'ease-out'}) },
    auto(el,ill){ if(state.choice.trade) return; const g=ill.querySelector('.k1g');
      el.classList.add('home','give'); el.style.left='14.5%'; el.style.top='50%';
      try{ miniDing(.18) }catch(e){}
      setTimeout(()=>{ el.remove(); g.classList.add('traded'); try{ footstep(.1) }catch(e){} },450);
      [0,1,2,3,4,5].forEach(i=>sndTimers.push(setTimeout(()=>{ try{ footstep(.06) }catch(e){} },1000+i*330)));
      applyChoice('trade','yes',null,2400) }
  },
  jt:{
    can:(el,ill)=>!state.choice.plant&&!el.classList.contains('used'),
    start(d){ jInit(d.ill); d.l0=parseFloat(d.el.style.left); d.t0=parseFloat(d.el.style.top); d.el.classList.remove('home'); d.el.classList.add('held') },
    move(d,dx,dy){ d.el.style.left=(d.l0+dx*100)+'%'; d.el.style.top=(d.t0+dy*100)+'%' },
    end(d){ d.el.classList.remove('held'); if(jNearSoil(d.ill,d.el)&&jAct(d.ill,d.el)) return; jHome(d.el); if(jNearSoil(d.ill,d.el)) d.el.animate([{rotate:'0deg'},{rotate:'-8deg'},{rotate:'6deg'},{rotate:'0deg'}],{duration:380}) },
    tap(d){ d.el.classList.remove('held'); d.el.animate([{translate:'0 0'},{translate:'0 -1.2cqh'},{translate:'0 0'}],{duration:360,easing:'ease-out'}) },
    auto(el,ill){ jInit(ill); const want=['trowel','bean','can'][ill._js]; if(el.dataset.tool===want) jAct(ill,el) }
  },
  jclimb:{
    can:()=>!state.choice.climb,
    start(d){ const c=d.ill.querySelector('.jclimb'); d.c=c; d.p0=+getComputedStyle(c).getPropertyValue('--p')||0; d.f=0 },
    move(d,dx,dy){ const p=Math.max(0,Math.min(1,d.p0-dy*.9)); d.c.style.setProperty('--p',p); const f=Math.floor(p*14)%2; if(f!==d.f){ d.f=f; d.c.querySelector('.jcl').dataset.on=f; try{ footstep(.05) }catch(e){} } if(p>=1) this.auto(null,d.ill) },
    end(){}, tap(d){ const c=d.ill.querySelector('.jcl'); c.dataset.on=c.dataset.on==='1'?0:1 },
    auto(el,ill){ if(state.choice.climb) return; const c=ill.querySelector('.jclimb'); c.style.setProperty('--p',1); c.querySelector('.jcl').dataset.on=0; const pad=ill.querySelector('.jclpad'); if(pad) pad.remove(); applyChoice('climb','yes',null,500) }
  },

  sill:{
    can:()=>!state.choice.out,
    start(d){ d.sp=d.el.querySelector('.spr'); sprFrame(d.sp,1); d.el.style.transition='none' },
    move(d,dx,dy){ d.p=clamp01(dy*4); d.el.style.translate=`-50% ${d.p*12}cqh` },
    end(d){ if(d.p>.45) this.auto(d.el,d.ill); else { spring(d.el,'translate','-50% 0'); sprFrame(d.sp,0) } },
    tap(d){ const sp=d.el.querySelector('.spr'); sprFrame(sp,1); setTimeout(()=>sprFrame(sp,0),420) },
    auto(el,ill){ if(state.choice.out) return; const sp=el.querySelector('.spr'); sprFrame(sp,1);
      el.classList.add('jump'); el.style.translate='-50% 0'; el.style.left='59%'; el.style.top='53%'; el.style.height='41%';
      setTimeout(()=>{ try{ footstep(.5) }catch(e){} el.outerHTML=`<span class="g8 down">${sprHold('gland',2,'','',1)}</span>`; setTimeout(()=>{ const g=ill.querySelector('.g8.down'); if(!g) return; g.innerHTML=sprHold('grise',2,'',''); g.classList.add('rise'); setTimeout(()=>{ const sp=g.querySelector('.spr'); sprFrame(sp,1) },450); setTimeout(()=>{ if(!g.isConnected) return; g.classList.add('look'); g.innerHTML=sprHold('glook',1,'','',0) },1500) },700);
        const h=ill.querySelector('.h8'); if(h) h.innerHTML=sprHold('hpoint',2,'mirror','height:52cqh');
        setTimeout(()=>{ const s2=ill.querySelector('.h8 .spr'); sprFrame(s2,1) },500);
        applyChoice('out','yes',null,700) },560) }
  },
  sun:{
    start(d){ d.anims=d.ill.getAnimations({subtree:true}).filter(a=>a.effect&&a.effect.getTiming); d.base=d.anims.map(a=>a.currentTime||0) },
    move(d,dx,dy){ const t=clamp01(dy*1.9)*9500; d.anims.forEach((a,i)=>{ const nt=Math.max(d.base[i],t); if((a.currentTime||0)<nt){ try{ a.currentTime=nt }catch(e){} } }) },
    end(){}, tap(d){ d.el.animate([{translate:'0 0'},{translate:'0 6%'},{translate:'0 0'}],{duration:420,easing:'ease-out'}) },
    auto(el,ill){ ill.getAnimations({subtree:true}).forEach(a=>{ try{ a.currentTime=Math.max(a.currentTime||0,9500) }catch(e){} }) }
  },
  map:{
    can:(el,ill)=>state.choice.clue!=='map',
    move(d,dx){ d.p=clamp01(dx*9); d.el.style.setProperty('--p',d.p) },
    end(d){ if(d.p>.55) this.auto(d.el,d.ill); else { d.el.classList.add('springy'); d.el.style.setProperty('--p',0); setTimeout(()=>d.el.classList.remove('springy'),500) } },
    tap(d){ d.el.classList.add('springy'); d.el.style.setProperty('--p',.22); setTimeout(()=>d.el.style.setProperty('--p',0),380); setTimeout(()=>d.el.classList.remove('springy'),900) },
    auto(el,ill){ el.classList.add('springy'); el.style.setProperty('--p',1); try{ footstep(.12) }catch(e){} setTimeout(()=>applyChoice('clue','map',el,500),450) }
  },
  bell:{
    can:()=>state.choice.clue!=='bell',
    start(d){ d.el.classList.add('lift'); d.img=d.el.querySelector('img'); d.img.style.transition='none'; d.last=0; d.dir=0; d.sw=d.el._sw||0 },
    move(d,dx){ const ang=Math.max(-16,Math.min(16,dx*240)); d.img.style.transform=`rotate(${ang}deg)`;
      const dir=Math.sign(ang-d.last); if(dir&&dir!==d.dir&&Math.abs(ang)>6){ d.dir=dir; d.sw++; miniDing(.18+.07*d.sw); if(d.sw>=4&&state.choice.clue!=='bell'){ this.auto(d.el,d.ill) } } d.last=ang },
    end(d){ d.el._sw=d.sw; spring(d.img,'transform','rotate(0deg)',600); if(state.choice.clue!=='bell') setTimeout(()=>d.el.classList.remove('lift'),650) },
    tap(d){ const i=d.el.querySelector('img'); d.el.classList.add('lift'); setTimeout(()=>{ if(state.choice.clue!=='bell') d.el.classList.remove('lift') },1100); d.el._sw=(d.el._sw||0)+1; miniDing(.2); i.style.transformOrigin='50% 97%'; i.animate([{transform:'rotate(0)'},{transform:'rotate(10deg)'},{transform:'rotate(-7deg)'},{transform:'rotate(4deg)'},{transform:'rotate(0)'}],{duration:700,easing:'ease-out'}); if(d.el._sw>=4) this.auto(d.el,d.ill) },
    auto(el,ill){ if(state.choice.clue==='bell') return; el._sw=0; const m=ill.querySelector('.clue.map'); if(m){ m.classList.add('springy'); m.style.setProperty('--p',0); setTimeout(()=>m.classList.remove('springy'),600) } applyChoice('clue','bell',el,1200) }
  },
  shutter:{
    can:()=>!state.choice.win,
    start(d){ d.img=d.el.querySelector('.dleaf'); d.L=d.el.classList.contains('l'); d.img.style.transition='none' },
    move(d,dx){ d.p=clamp01((d.L?-dx:dx)*9); d.img.style.transform=`rotateY(${(d.L?-1:1)*82*d.p}deg)` },
    end(d){ if(d.p>.5) this.auto(d.el,d.ill); else { spring(d.img,'transform','rotateY(0deg)') } },
    tap(d){ const i=d.el.querySelector('.dleaf'), L=d.el.classList.contains('l'); i.animate([{transform:'rotateY(0)'},{transform:`rotateY(${L?-14:14}deg)`},{transform:`rotateY(${L?-4:4}deg)`},{transform:'rotateY(0)'}],{duration:520,easing:'ease-out'}); try{ footstep(.08) }catch(e){} },
    auto(el,ill){ ill.querySelectorAll('.shutC').forEach(s=>{ const i=s.querySelector('.dleaf'), L=s.classList.contains('l'); i.style.animation='none'; i.style.transition='transform .3s cubic-bezier(.4,0,1,1)'; i.style.transform=`rotateY(${L?-90:90}deg)`; s.style.transition='opacity 0s linear .3s'; s.style.opacity='0' }); try{ creak() }catch(e){} applyChoice('win','open',el,1100) }
  },
  push:{
    can:(el,ill)=>ill.classList.contains('ready15')&&!ill.classList.contains('pushing'),
    start(d){ const q=c=>d.ill.querySelector(c); d.q=q; d.el.style.opacity='0'; const w1=q('.sp.w1'); if(w1){ w1.classList.remove('enter','idle'); w1.classList.add('on') } const wk=q('.witch15'); if(wk) wk.style.visibility='hidden'; q('.sp.g1').classList.add('on'); d.p=0 },
    move(d,dx){ d.p=clamp01(dx*6.5); const p=d.p, q=d.q;
      const gi=p<.34?1:p<.68?2:3, wi=p<.45?1:p<.8?2:3;
      [1,2,3].forEach(n=>{ const g=q('.sp.g'+n), w=q('.sp.w'+n); g.classList.toggle('on',n===gi); w.classList.toggle('on',n===wi); g.style.translate=`${[-1.5,.8,3.2][gi-1]}cqw 0`; w.style.translate=`${[0,1.4,3.2][wi-1]}cqw ${[0,-.3,-.6][wi-1]}cqh` }) },
    end(d){ if(d.p>.82) pushFinish(d.ill); else this.cancel(d) },
    cancel(d){ const q=d.q; [1,2,3].forEach(n=>{ const g=q('.sp.g'+n), w=q('.sp.w'+n); g.classList.remove('on'); w.classList.remove('on'); g.style.translate=''; w.style.translate='' }); const w1=q('.sp.w1'); w1.classList.add('on','idle'); d.el.style.opacity='1' },
    tap(d){ const q=d.q; q('.sp.g1').animate([{translate:'0 0'},{translate:'1cqw 0'},{translate:'0 0'}],{duration:420,easing:'ease-out'}); setTimeout(()=>this.cancel(d),430) },
    auto(el,ill){ if(!this.can(el,ill)) return; this.start({el,ill,p:0}); pushFinish(ill) }
  },
  kid:{
    can:(el,ill)=>(ill.classList.contains('shore')||!!ill.querySelector('.boat14.sb'))&&!el.classList.contains('seated')&&state.choice.cross!=='boat',
    start(d){ d.el.style.animation='none'; d.el.style.transition='none'; d.sp=d.el.querySelector('.spr'); sprFrame(d.sp,0) },
    move(d,dx,dy,e){ d.el.style.translate=`${dx*d.r.width}px ${dy*d.r.height}px`; d.cx=e.clientX; d.cy=e.clientY;
      const bt=d.ill.querySelector('.boat14'), b=bt.getBoundingClientRect(), padX=b.width*.25;
      d.over=d.cx>b.left-padX&&d.cx<b.right+padX&&d.cy>b.top&&d.cy<b.bottom+b.height*.15; bt.classList.toggle('target',d.over); sprFrame(d.sp,d.over?1:0) },
    end(d){ d.ill.querySelector('.boat14').classList.remove('target'); if(d.over) this.seat(d.el,d.ill); else { spring(d.el,'translate','0 0'); sprFrame(d.sp,0); setTimeout(()=>d.el.style.animation='',420) } },
    tap(d){ d.el.classList.remove('hop'); void d.el.offsetWidth; d.el.classList.add('hop') },
    auto(el,ill){ if(this.can(el,ill)) this.seat(el,ill) },
    seat(el,ill){
      const bt=ill.querySelector('.boat14'), k=['h','p','g'].find(c=>el.classList.contains(c));
      el.classList.add('seated'); sprFrame(el.querySelector('.spr'),1);
      const ir=ill.getBoundingClientRect(), br=bt.getBoundingClientRect(), cur=el.getBoundingClientRect();
      const tx=(br.left+br.width*.55)-(cur.left+cur.width/2), ty=(br.top+br.height*[.3,.5,.68][['h','p','g'].indexOf(k)])-cur.bottom;
      const t0=getComputedStyle(el).translate.split(' ').map(parseFloat); const ox=t0[0]||0, oy=t0[1]||0;
      el.style.transformOrigin='50% 100%'; el.style.transition='translate .3s cubic-bezier(.35,0,.3,1), scale .3s ease, opacity .25s ease .12s';
      el.style.translate=`${ox+tx}px ${oy+ty}px`; el.style.scale='.55'; el.style.opacity='0';
      try{ footstep(.2) }catch(e){}
      setTimeout(()=>{ const ly=bt.querySelector('.ly.'+k); if(ly) ly.classList.add('on'); bt.classList.remove('rock'); void bt.offsetWidth; bt.classList.add('rock') },230);
      if(ill.querySelectorAll('.k14.seated').length===3) setTimeout(()=>{
        bt.classList.add('away'); bt.style.transition='translate 3.4s cubic-bezier(.4,0,.2,1), scale 3.4s cubic-bezier(.4,0,.2,1), opacity 1s ease 2.4s'; bt.style.translate=bt.classList.contains('sb')?`${(bt._x||0)+6}cqw ${-(bt._x||0)*.07-15}cqh`:`${(bt._x||0)+9}cqw ${-(bt._x||0)*.07-13}cqh`; bt.style.scale='.45'; bt.style.opacity='0'; try{ setTimeout(creak,300) }catch(e){}
        const tp=book.querySelector(':scope > .spread .storytext p .hintline'); if(tp) tp.remove();
        applyChoice('cross','boat',bt,1600) },1100);
    }
  },
  boat:{
    can:(el,ill)=>state.choice.cross!=='boat'&&!ill.querySelector('.k14.seated')&&!el.classList.contains('sb'),
    start(d){ d.x0=d.el._x||0; d.lx=d.x0; d.el.style.transition='none' },
    move(d,dx){ const x=Math.max(0,Math.min(9,d.x0+dx*100)); d.el._x=x; d.el.style.translate=`${x}cqw ${-x*.07}cqh`; d.el.style.rotate=`${Math.max(-3,Math.min(3,(d.lx-x)*1.5))}deg`; d.lx=x },
    end(d){ spring(d.el,'rotate','0deg',600); this.dock(d.el,d.ill) },
    tap(d){ d.el.classList.remove('rock'); void d.el.offsetWidth; d.el.classList.add('rock') },
    auto(el,ill){ el._x=Math.max(el._x||0,8); el.style.transition='translate .6s ease-out'; el.style.translate=`${el._x}cqw ${-el._x*.07}cqh`; this.dock(el,ill) },
    dock(el,ill){
      const near=(el._x||0)>=3, was=ill.classList.contains('shore'); ill.classList.toggle('shore',near);
      const tp=book.querySelector(':scope > .spread .storytext p');
      if(near&&!was){ try{ footstep(.15) }catch(e){} if(tp&&!tp.querySelector('.hintline')){ tp.insertAdjacentHTML('beforeend',' <span class="res hintline">배가 물가에 닿았어요. 아이들을 한 명씩 배에 태워 주세요.</span>'); readAlong(true) } }
      if(!near){ const h=tp&&tp.querySelector('.hintline'); if(h) h.remove() }
    }
  },
};
function splash16(v=.2){ try{ AC=AC||new (window.AudioContext||window.webkitAudioContext)(); const t=AC.currentTime, n=AC.createBufferSource(); n.buffer=noiseBuf(); const f=AC.createBiquadFilter(); f.type='bandpass'; f.frequency.value=1100; f.Q.value=.7; const g=AC.createGain(); g.gain.setValueAtTime(0,t); g.gain.linearRampToValueAtTime(v,t+.04); g.gain.exponentialRampToValueAtTime(.001,t+.45); n.connect(f).connect(g).connect(AC.destination); n.start(t); n.stop(t+.5) }catch(e){} }
function rowStroke(ill){
  if(state.choice.row||!ill) return;
  const b=ill.querySelector('.rowboat'); if(!b) return;
  ill.classList.add('rowed');
  ill._n=(ill._n||0)+1; const rp=Math.min(1,ill._n/6); ill._rp=rp;
  b.style.setProperty('--rp',rp); ill.style.setProperty('--dawn',rp);
  b.classList.remove('surge'); void b.offsetWidth; b.classList.add('surge');
  splash16(.18);
  const r=b.getBoundingClientRect(), ir=ill.getBoundingClientRect();
  [[.24,.78],[.55,.92]].forEach(([fx,fy],k)=>setTimeout(()=>{ const m=document.createElement('img'); m.className='ripple16'; m.src=IMG.rip2; m.style.left=((r.left+r.width*fx-ir.left)/ir.width*100)+'%'; m.style.top=((r.top+r.height*fy-ir.top)/ir.height*100)+'%'; ill.appendChild(m); setTimeout(()=>m.remove(),1700) },k*140));
  if(rp>=1){ ill.classList.add('rowdone'); sndTimers.push(setTimeout(()=>{ applyChoice('row','yes',null,0); const pad=ill.querySelector('.rowpad'); if(pad) pad.remove(); const h=ill.querySelector('.rowhint'); if(h) h.remove() },1500)) }
}
DRAG.row={
  can:(el,ill)=>!state.choice.row,
  start(d){ d.anchor=0; d.last=0; d.ready=true },
  move(d,dx){ if(dx>d.last){ if(dx-d.anchor>.015||!d.ready){ d.anchor=Math.max(d.anchor,dx) } if(dx>d.anchor-.0) {} } 
    if(dx>d.last+.003&&!d.ready&&dx-d.low>.02){ d.ready=true; d.anchor=dx }
    if(d.ready&&d.anchor-dx>=.06){ rowStroke(d.ill); d.ready=false; d.low=dx }
    if(!d.ready) d.low=Math.min(d.low,dx);
    d.last=dx },
  end(){}, tap(d){ const b=d.ill.querySelector('.rowboat'); if(b){ b.classList.remove('surge'); void b.offsetWidth; b.classList.add('surge') } },
  auto(el,ill){ rowStroke(ill) }
};
let dg=null;
book.addEventListener('pointerdown',e=>{
  const el=e.target.closest('[data-drag]'); if(!el||state.busy||e.button!==0) return;
  const def=DRAG[el.dataset.drag], ill=el.closest('.ill'); if(!def||(def.can&&!def.can(el,ill))) return; if(def===DRAG.map) el.style.setProperty('--p',0);
  e.preventDefault(); e.stopPropagation();
  dg={def,el,ill,r:ill.getBoundingClientRect(),x0:e.clientX,y0:e.clientY,moved:false,id:e.pointerId,p:0};
  try{ el.setPointerCapture(e.pointerId) }catch(err){}
  el.classList.add('dragging'); def.start&&def.start(dg);
});
window.addEventListener('pointermove',e=>{
  if(!dg||e.pointerId!==dg.id) return;
  const dx=(e.clientX-dg.x0)/dg.r.width, dy=(e.clientY-dg.y0)/dg.r.height;
  if(!dg.moved&&Math.hypot(dx*dg.r.width,dy*dg.r.height)<6) return;
  dg.moved=true; if(dg.def.can&&!dg.def.can(dg.el,dg.ill)) return; dg.def.move(dg,dx,dy,e);
});
const dragUp=e=>{ if(!dg||e.pointerId!==dg.id) return; const d=dg; dg=null; d.el.classList.remove('dragging'); if(d.def.can&&!d.def.can(d.el,d.ill)&&d.def!==DRAG.bell) return; if(!d.moved) d.def.tap&&d.def.tap(d); else d.def.end(d) };
window.addEventListener('pointerup',dragUp); window.addEventListener('pointercancel',dragUp);
window.addEventListener('keydown',e=>{ if(e.key!=='ArrowUp'&&e.key!=='ArrowDown') return; const ill=book.querySelector(':scope > .spread .ill'); const c=ill&&ill.querySelector('.k5:not(.k11)'); if(!c) return; e.preventDefault(); if(state.choice.climb) return;
  const p=Math.max(0,Math.min(1,(+c.style.getPropertyValue('--p')||0)+(e.key==='ArrowUp'?1:-1)/16)); c.classList.add('glide'); c.style.setProperty('--p',p); const j=c.querySelector('.k5jack'); j.dataset.f=(+j.dataset.f+1)%4; try{ footstep(.05) }catch(err){} if(p>=1&&!state.choice.climb) applyChoice('climb','yes',null,700) });
book.addEventListener('keydown',e=>{ const el=e.target.closest&&e.target.closest('[data-drag]'); if(el&&(e.key==='Enter'||e.key===' ')){ e.preventDefault(); const d=DRAG[el.dataset.drag], ill=el.closest('.ill'); if(d&&(!d.can||d.can(el,ill))) d.auto(el,ill) } });
// river: look before choosing
book.addEventListener('pointerover',e=>{
  const br=e.target.closest('.br14'); if(br&&!state.choice.cross){ const t=performance.now(); if(!br._t||t-br._t>1500){ br._t=t; crumble14(br,br.closest('.ill')) } }
  const bt=e.target.closest('.boat14'); if(bt&&!state.choice.cross&&!dg){ const t=performance.now(); if(!bt._t||t-bt._t>1800){ bt._t=t; bt.classList.remove('rock'); void bt.offsetWidth; bt.classList.add('rock') } }
});
book.addEventListener('wheel',e=>{ const pad=e.target.closest&&e.target.closest('.k5pad'); if(!pad) return; const ill=pad.closest('.ill'), c=ill&&ill.querySelector('.k5:not(.k11)'); if(!c) return; e.preventDefault(); if(state.choice.climb) return;
  const now=performance.now(); if(c._w&&now-c._w<70) return; c._w=now; const p=Math.max(0,Math.min(1,(+c.style.getPropertyValue('--p')||0)+(e.deltaY<0?1:-1)/16)); c.classList.add('glide'); c.style.setProperty('--p',p); const j=c.querySelector('.k5jack'); j.dataset.f=(+j.dataset.f+1)%4; try{ footstep(.05) }catch(err){} if(p>=1&&!state.choice.climb) applyChoice('climb','yes',null,700) },{passive:false});
const K12DIRS=['ArrowUp','ArrowRight','ArrowDown','ArrowLeft'];
function k12Press(ill,key){ const k=ill&&ill.querySelector('.k12'); if(!k||state.choice.chop||k._busy) return;
  const seq=(k.dataset.seq||'').split(','), h0=+k.dataset.hits||0, caps=[...k.querySelectorAll('.k12cap')], cur=caps[h0];
  if(key&&key!==seq[h0]){ if(cur){ cur.classList.remove('bad'); void cur.offsetWidth; cur.classList.add('bad') } try{ footstep(.04) }catch(e){} return }
  k._busy=true; const j=k.querySelector('.k12jack'); const T=(ms,f)=>sndTimers.push(setTimeout(()=>{ if(k.isConnected) f() },ms)); const h=h0+1;
  j.dataset.p=0; T(150,()=>{ j.dataset.p=1 });
  T(300,()=>{ j.dataset.p=2; k.dataset.hits=h; k.dataset.n=Math.min(3,Math.floor(h/2)); try{ footstep(.7) }catch(e){}
    k.classList.remove('shake','chip'); void k.offsetWidth; k.classList.add('shake','chip');
    caps.forEach((c,n)=>{ c.classList.toggle('ok',n<h); c.classList.toggle('on',n===h) }) });
  T(620,()=>{ j.dataset.p=3 });
  if(h>=6){ T(760,()=>{ try{ creak() }catch(e){} k.dataset.fall=0 }); T(1180,()=>{ k.dataset.fall=1; try{ footstep(.5) }catch(e){} }); T(1640,()=>{ k.dataset.fall=2; k.classList.add('down'); try{ footstep(1) }catch(e){} }); T(2000,()=>applyChoice('chop','yes',null,600)) }
  else T(800,()=>{ k._busy=false }) }

function pushFinish(ill){
  if(ill.classList.contains('pushing')) return; ill.classList.add('pushing');
  const q=c=>ill.querySelector(c), on=(c,v)=>{const e=q('.sp.'+c); if(e) e.classList.toggle('on',v)};
  const g=q('.chr2[aria-label="그레텔"]');
  ['g1','g2','w1','w2'].forEach(c=>on(c,false)); on('g3',true); on('w3',true);
  const T=(ms,f)=>sndTimers.push(setTimeout(f,ms));
  T(140,()=>{ on('w3',false); ill.classList.add('cut'); const dp=q('.dopen15'); if(dp) dp.style.display='none'; footstep(.9); setTimeout(()=>footstep(.5),90) });
  T(1000,()=>{ ['g1','g2','g3'].forEach(c=>{const e=q('.sp.'+c); if(e){ e.classList.remove('on'); e.style.translate='' }}); if(g){ g.style.left='35%'; g.style.opacity='1'; g.style.pointerEvents=''; g.removeAttribute('data-drag') } });
  T(1200,()=>applyChoice('push','yes',null,0));
}
function pushSeq(ill){ pushFinish(ill) }
const SOUNDS={
  k8in(){ [0,600,1200].forEach(t=>sndTimers.push(setTimeout(()=>{ try{ footstep(.4) }catch(e){} },t))) },
  k10(){ const il=book.querySelector(':scope > .spread .ill'); if(!il||state.choice.chase) return; try{ creak() }catch(e){} [0,500,1000,1500,2000].forEach(t=>sndTimers.push(setTimeout(()=>{ try{ footstep(.45) }catch(e){} },400+t))) },
  jgrow2(){ const ill=book.querySelector(':scope > .spread .ill'); if(!ill) return; if(state.choice.grow){ ill.dataset.st=4; ill.classList.add('jmorning','jackout'); return } ill.dataset.st=1;
    const st=()=>book.querySelector(':scope > .spread .storytext'); const T=(ms,f)=>sndTimers.push(setTimeout(()=>{ if(ill.isConnected) f() },ms));
    T(900,()=>ill.classList.add('jdusk')); T(2300,()=>{ const s=st(); if(s) s.classList.add('dark') }); T(3300,()=>ill.classList.add('jnightsky'));
    T(3700,()=>jStage(ill,1)); T(5000,()=>jStage(ill,2)); T(6300,()=>jStage(ill,3));
    T(7500,()=>{ ill.classList.remove('jnightsky','jdusk'); ill.classList.add('jmorning') }); T(8100,()=>jStage(ill,4)); T(8900,()=>{ const s=st(); if(s) s.classList.remove('dark') });
    
    T(9400,()=>applyChoice('grow','yes',null,0)) },

  autoDoor(){ sndTimers.push(setTimeout(()=>{ const ill=book.querySelector(':scope > .spread .ill'); if(ill&&!ill.classList.contains('opened')) ill.classList.add('opened') },10000)) },
  arrive(){ sndTimers.push(setTimeout(()=>{ const p=book.querySelector(':scope > .spread .pair.arrive17'); if(p&&!p.classList.contains('go')) p.classList.add('stop') },5600)) },
  river(){ const il=book.querySelector(':scope > .spread .ill'); if(il){ il._rp=state.choice.row?1:0; il.style.setProperty('--dawn',il._rp) } },
  witchSteps(){ // an old woman's slow steps coming closer, once the eyes are open
    for(let i=0;i<11;i++) sndTimers.push(setTimeout(()=>footstep(.05+.32*(i/10)),4300+i*560)) },
  witchAuto(){ sndTimers.push(setTimeout(()=>{ const ill=book.querySelector(':scope > .spread .ill'); if(ill&&!ill.classList.contains('wgone')){ ill.classList.add('wgone'); sndTimers.push(setTimeout(creak,1500)) } },5000)) },
  ovenScene(){
    if(state.choice.push) return;
    sndTimers.push(setTimeout(creak,600));
    for(let i=0;i<7;i++) sndTimers.push(setTimeout(()=>footstep(.32-.02*i),1150+i*480));
    sndTimers.push(setTimeout(()=>{ const w=book.querySelector(':scope > .spread .sp.w1.enter'); if(w&&!w.closest('.ill').classList.contains('pushing')){ w.classList.add('idle'); w.closest('.ill').classList.add('ready15') } },4800));
  }
};
/* ---------- read-along (따라 읽기) ----------
   Words light up one by one as if a narrator were reading.
   When voice files are added later, put per-page word timings in NARRATION[story][page] = [ms, ms, ...]
   (start time of each word) and play the audio in readAlong where marked. */
const NARRATION={};
let readTok=0;
function wrapWords(el){
  const walk=n=>{ [...n.childNodes].forEach(c=>{
    if(c.nodeType===3){ const parts=c.textContent.split(/(\s+)/); const f=document.createDocumentFragment();
      parts.forEach(t=>{ if(!t) return; if(/^\s+$/.test(t)) f.appendChild(document.createTextNode(t)); else { const w=document.createElement('span'); w.className='w'; w.textContent=t; f.appendChild(w) } });
      c.replaceWith(f) }
    else if(c.nodeType===1 && !c.classList.contains('w')) walk(c) }) };
  walk(el); return [...el.querySelectorAll('.w')];
}
function wrapSentences(el){
  const walk=n=>{ [...n.childNodes].forEach(c=>{
    if(c.nodeType===3){ const parts=c.textContent.match(/[^.!?]+[.!?]+["”’']?\s*|[^.!?]+$/g)||[]; const f=document.createDocumentFragment();
      parts.forEach(t=>{ if(!t.trim()){ f.appendChild(document.createTextNode(t)); return } const sp=document.createElement('span'); sp.className='sen'; sp.textContent=t; f.appendChild(sp) });
      c.replaceWith(f) }
    else if(c.nodeType===1 && !c.classList.contains('sen')) walk(c) }) };
  walk(el); return [...el.querySelectorAll('.sen')];
}
function readAlong(onlyNew){
  const tok=++readTok;
  const st=book.querySelector(':scope > .spread .storytext'); if(!st) return;
  const p=st.querySelector('p'); if(!p) return;
  const sens=wrapSentences(p); if(!sens.length) return;
  const todo=onlyNew?sens.filter(x=>x.closest('.res')):sens;
  todo.forEach(x=>x.classList.add('pend'));
  if(reduced){ todo.forEach(x=>x.classList.remove('pend')); return }
  let t=onlyNew?80:(st.closest('.spread').querySelector('.lid')?4300:350);
  // TODO(voice): when narration audio exists, start it here and time each sentence to it
  /* 문장 중간에 끼워 넣은 낱말(예: 끌 수 있는 “튼튼한”) 때문에 한 문장이 여러 조각으로 나뉘어도, 문장 끝까지 한꺼번에 보여 줘요 */
  const ends=x=>/[.!?…~”"’'」』)]\s*$/.test(x.textContent.trim());
  const groups=[];todo.forEach(x=>{ const g=groups[groups.length-1]; if(g&&!g.done) g.items.push(x); else groups.push({items:[x],done:false}); groups[groups.length-1].done=ends(x) });
  groups.forEach(g=>{ const at=t; setTimeout(()=>{ if(tok===readTok) g.items.forEach(x=>x.classList.remove('pend')) },at); t+=Math.max(900,500+g.items.reduce((n,x)=>n+x.textContent.length,0)*38) });
}
let idleT=null;
function armIdle(){ clearTimeout(idleT); const ill=book.querySelector(':scope > .spread .ill'); if(!ill) return; ill.classList.remove('idle'); idleT=setTimeout(()=>{ if(book.querySelector(':scope > .spread .ill')===ill) ill.classList.add('idle') },ill.querySelector('.lid')?11000:7000) }
book.addEventListener('pointerdown',()=>armIdle(),{capture:true});
let crRAF=null;
function startCredits(){
  cancelAnimationFrame(crRAF);
  const box=book.querySelector(':scope > .spread .credits'); if(!box) return;
  let hold=performance.now()+1800, last=performance.now(), acc=box.scrollTop;
  const pause=()=>{ hold=performance.now()+3500; acc=box.scrollTop };
  ['wheel','touchstart','pointerdown','keydown'].forEach(ev=>box.addEventListener(ev,pause,{passive:true}));
  const step=now=>{ if(!box.isConnected) return; const dt=now-last; last=now;
    if(now>hold&&!reduced){ acc=Math.max(acc,box.scrollTop)+dt*.028*box.clientHeight/100; box.scrollTop=acc; if(box.scrollTop+box.clientHeight>=box.scrollHeight-2) return }
    crRAF=requestAnimationFrame(step) };
  crRAF=requestAnimationFrame(step);
}
function pageShown(){
  sndTimers.forEach(clearTimeout); sndTimers=[]; armIdle();
  { const cp=pagesFor(state.story)[state.page]; if(cp&&cp.kind==='fin'){ startCredits(); return } }
  readAlong(false);
  const p=pagesFor(state.story)[state.page]; if(state.story==='jack'){ const il=book.querySelector(':scope > .spread .ill'); if(il&&il.querySelector('.jt')) jInit(il) } if(p&&p.sound&&SOUNDS[p.sound]) SOUNDS[p.sound]();
}

/* living fire: every flame tongue gets its own jittery, rising-and-falling motion; light flickers; embers float up */
function noise(){ let v=0, t=0; return dt=>{ t-=dt; if(t<=0){ v=Math.random()*2-1; t=60+Math.random()*140 } return v } }
let fireT=performance.now();
(function fireLoop(now){
  const dt=now-fireT; fireT=now;
  book.querySelectorAll(':scope > .spread .oven').forEach(ov=>{
    const stoke=ov.closest('.ill').classList.contains('stoke');
    ov.querySelectorAll('.flame img').forEach((im,i)=>{
      const st=im._n||(im._n={a:noise(),b:noise(),c:noise(),y:1,x:1,k:0,o:1}), fx=+getComputedStyle(im.parentNode).getPropertyValue('--fx')||1;
      const ty=1+.16*st.a(dt), tx=1+.07*st.b(dt), tk=5*st.c(dt);
      st.y+=(ty-st.y)*.18; st.x+=(tx-st.x)*.18; st.k+=(tk-st.k)*.12; st.o+=((.82+.18*Math.random())-st.o)*.25;
      im.style.transform=`scaleX(${(fx*st.x).toFixed(3)}) scaleY(${st.y.toFixed(3)}) skewX(${st.k.toFixed(2)}deg)`;
      im.style.opacity=st.o.toFixed(2);
    });
    const L=ov.querySelector('.ovenlight'); L._v=(L._v??.8)+((stoke?1:.68+.32*Math.random())-(L._v??.8))*.3; L.style.opacity=L._v.toFixed(2);
    const g=ov.parentNode.querySelector('.ovenglow'); if(g) g.style.opacity=(.55+.45*L._v).toFixed(2);
    // licking tongues of flame
    if(Math.random()<(stoke?.75:.45)){
      const p=document.createElement('span'); p.className='fp'; const w=(stoke?26:18)+Math.random()*12;
      p.style.width=w+'%'; p.style.height=(w*1.15)+'%'; p.style.left=(32+Math.random()*36-w/2)+'%'; ov.insertBefore(p,ov.querySelector('.ember')||null);
      p.animate([{transform:'translateY(0) scale(1,1)',opacity:.0},{opacity:.95,offset:.15},{transform:`translate(${(Math.random()-.5)*30}%,-${(stoke?170:110)+Math.random()*90}%) scale(.25,.55)`,opacity:0}],{duration:520+Math.random()*520,easing:'ease-out'}).onfinish=()=>p.remove();
    }
    if(Math.random()<(stoke?.35:.08)){
      const e=document.createElement('span'); e.className='ember';
      const x=30+Math.random()*45; e.style.left=x+'%'; e.style.top='78%'; ov.appendChild(e);
      e.animate([{transform:'translate(0,0)',opacity:1},{transform:`translate(${(Math.random()-.5)*40}%,-${300+Math.random()*500}%)`,opacity:0}],{duration:900+Math.random()*900,easing:'ease-out'}).onfinish=()=>e.remove();
    }
  });
  requestAnimationFrame(fireLoop);
})(performance.now());

/* characters reaching the candy house stop and look */
book.addEventListener('animationend',e=>{
  if(e.animationName==='witchOut'){ const sp=e.target.closest('.spread'); setPose(sp.querySelector('.chr2[aria-label="헨젤"]'),IMG.b_stand,false); setPose(sp.querySelector('.chr2[aria-label="그레텔"]'),IMG.g_basket,false); return }
  if(e.animationName!=='walkin') return;
  const w=e.target; w.classList.add('arrived');
  setPose(w.querySelector('.chr2[aria-label="헨젤"]'),IMG.b_point,false);
  setPose(w.querySelector('.chr2[aria-label="그레텔"]'),IMG.g_basket,false);
});

/* drag a page to turn it */
let pd=null;
book.addEventListener('pointerdown',e=>{
  if(state.busy||e.button!==0||book.classList.contains('closed')) return;
  if(e.target.closest('button,[data-drag],.credits')) return;
  { const _il=book.querySelector(':scope > .spread .ill'), _p=state.story&&pagesFor(state.story)[state.page]; if(_il&&_p&&_p.need&&!state.choice[_p.need]&&_il.querySelector('[data-drag]')) return }
  const r=book.getBoundingClientRect();
  pd={x:e.clientX,y:e.clientY,side:e.clientX>r.left+r.width/2?'R':'L',w:r.width,flip:null,lx:e.clientX,lt:performance.now(),v:0};
});
window.addEventListener('pointermove',e=>{
  if(!pd) return;
  const dx=e.clientX-pd.x;
  if(!pd.flip){
    if(Math.abs(dx)<8||Math.abs(dx)<Math.abs(e.clientY-pd.y)) return;
    let to=null;
    if(pd.side==='R'&&dx<0) to=state.page+1;
    if(pd.side==='L'&&dx>0) to=state.page-1;
    if(to===null){pd=null;return}
    pd.flip=prepFlip(to);
    if(!pd.flip){ if(to>state.page) shakeChoices(); pd=null; return }
    document.body.style.cursor='grabbing';
  }
  const now=performance.now(); pd.v=(e.clientX-pd.lx)/Math.max(1,now-pd.lt); pd.lx=e.clientX; pd.lt=now;
  const p=Math.max(0,Math.min(1,(pd.flip.dir>0?-dx:dx)/(pd.w*.7)));
  pd.flip.set(p);
});
const endPageDrag=()=>{
  if(!pd) return; const d=pd; pd=null; document.body.style.cursor='';
  if(!d.flip) return;
  const fast=d.flip.dir>0?d.v<-.3:d.v>.3;
  d.flip.end(d.flip.p>.3||fast,true);
};
window.addEventListener('pointerup',endPageDrag);
window.addEventListener('pointercancel',endPageDrag);

function applyChoice(k,v,src,textDelay=900){
  state.choice[k]=v;
  const cur=book.querySelector(':scope > .spread'), p=pagesFor(state.story)[state.page];
  cur.querySelectorAll(`[data-choose^="${k}:"]`).forEach(b=>{
    const on=b.dataset.choose===`${k}:${v}`;
    if(b.classList.contains('hs')){b.classList.toggle('chosen',on);b.classList.toggle('quiet',!on)}
    else b.setAttribute('aria-pressed',on);
  });
  const ill=cur.querySelector('.ill'); ill.dataset.pick=v; ill.classList.remove('idle');
  const showText=()=>{ if(book.querySelector(':scope > .spread')!==cur) return;
    const tp=cur.querySelector('.storytext p'); if(tp&&typeof p.text==='function'){ tp.innerHTML=p.text(); readAlong(true) }
    const nxb=cur.querySelector('.pnav.next'); if(nxb){ nxb.disabled=false; nxb.hidden=!(state.page<pagesFor(state.story).length-1) } };
  if(state.story==='jack'){ const nb0=cur.querySelector('.pnav.next'); if(nb0){ nb0.disabled=false; nb0.hidden=!(state.page<pagesFor(state.story).length-1) } }
  if(textDelay) sndTimers.push(setTimeout(showText,textDelay)); else showText();
  if(k==='clue'&&v==='bell') bellChime();
  if(state.story==='jack'&&(k==='climb'||k==='descend'||k==='loot'||k==='plant'||k==='grow')){ const pg=state.page; let tries=0; const turn=()=>{ if(state.page!==pg||state.choice[k]!==v||tries++>40) return; if(!state.busy&&canGo(pg+1)) go(pg+1); else setTimeout(turn,300) }; setTimeout(turn,(textDelay||0)+(k==='loot'?1500:k==='plant'?2600:k==='grow'?2800:1800)) }
  if(k==='cross'&&v==='bridge'){
    cur.querySelectorAll('.k14').forEach((kd,n)=>setTimeout(()=>{kd.classList.remove('hop'); void kd.offsetWidth; kd.classList.add('hop')},n*120));
    crumble14(src&&src.classList.contains('r')?ill.querySelector('.br14.r'):ill.querySelector('.br14.l'),ill);
  }
  if(k==='act'){ const H=cur.querySelector('.chr2[aria-label="헨젤"]'), G=cur.querySelector('.chr2[aria-label="그레텔"]'), br=ill.querySelector('.bread5 .spr'), stm=ill.querySelectorAll('.steam');
    clearInterval(ill._eat);
    if(v==='bread'){ let f=0; sprFrame(br,0); turnHead(G,IMG.gR); 
      setTimeout(()=>{ [[H,'heat',1.7,1.0],[G,'geat',1.9,1.0]].forEach(([b,key,dur,kk])=>{ const sp=swapToSpr(b,key,2,{dur,k:kk}); if(sp) sp.animate([{opacity:0},{opacity:1}],{duration:380,easing:'ease-out'}) }) },300);
      ill._eat=setInterval(()=>{ if(!br.isConnected){ clearInterval(ill._eat); return } f++; sprFrame(br,f); if(f===1) ill.classList.add('ate'); try{ footstep(.06) }catch(e){}
        if(f>=4){ clearInterval(ill._eat); setTimeout(()=>{ unSpr(H); unSpr(G) },900) } },1500) }
    else { unSpr(H); unSpr(G); turnHead(G,IMG.gL); sprFrame(br,0); ill.classList.remove('ate'); if(v==='side'){} } }
  if(k==='win'){ const h=cur.querySelector('.chr2[aria-label="헨젤"]'); const sp=swapToSpr(h,'hreach',2,{hold:true,k:1}); setTimeout(()=>sprFrame(sp,1),320) }
  if(k==='path'){
    swapToSpr(cur.querySelector('.chr2[aria-label="헨젤"]'),'hpoint',2,{dur:2.6,k:1.0,flip:v==='candy'});
    lookLoop(cur.querySelector('.chr2[aria-label="그레텔"]'),v==='candy'?IMG.gL:IMG.gR,v==='candy'?IMG.gR:IMG.gL,1300);
  }
}
book.addEventListener('click',e=>{
  const ch=e.target.closest('[data-choose]');
  if(ch){
    const [k,v]=ch.dataset.choose.split(':');
    if(state.choice[k]===v) return;
    if(k==='cross'&&v==='bridge'){ const il=ch.closest('.ill'); if(il&&il.querySelector('.k14.seated')) return; }
    applyChoice(k,v,ch,k==='cross'?1300:900);
    return;
  }
  const a=e.target.closest('[data-act]'); if(!a) return;
  const act=a.dataset.act, ill=a.closest('.ill');
  if(act==='skip'){ const p=pagesFor(state.story)[state.page]; const ilx=book.querySelector(':scope > .spread .ill'); if(p&&p.need==='chop'&&ilx){ const k=ilx.querySelector('.k12'); if(k){ k.dataset.n=3; k.dataset.fall=2; k.classList.add('down') } }
    if(p&&p.longanim&&!(p.need&&SKIPN[p.need])){ sndTimers.forEach(clearTimeout); sndTimers=[]; if(p.longanim!==true) p.longanim(ill||book.querySelector(':scope > .spread .ill'));
      const il=book.querySelector(':scope > .spread .ill'); il.getAnimations({subtree:true}).forEach(an=>{ try{ if(an.effect&&an.effect.getComputedTiming().iterations!==Infinity) an.finish() }catch(e){} }); a.remove(); return }
    if(p&&p.need&&!state.choice[p.need]){ sndTimers.forEach(clearTimeout); sndTimers=[]; state.choice[p.need]=SKIPN[p.need]||'yes'; const old=book.querySelector(':scope > .spread'); old.replaceWith(render(state.page)); pageShown(); focusNav() } return }
  if(act==='fnbell') return;
  if(act==='fndot'){ if(!a.classList.contains('next')||state.choice.follow) return; const k=+a.dataset.k; a.classList.remove('next'); a.classList.add('on'); try{ miniDing(.1); footstep(.08) }catch(e){}
    const g=ill.querySelector('.fngrp'); g.style.setProperty('--g',k+1); const n=ill.querySelector(`.fndot[data-k="${k+1}"]`); if(n) n.classList.add('next'); else applyChoice('follow','yes',null,900); return }
  if(act==='fnhouse'){ if(state.choice.home) return; ill.querySelector('.fnhome').classList.add('lit'); a.remove(); try{ miniDing(.15) }catch(e){} applyChoice('home','yes',null,2200); return }
  if(act==='k6door'){ if(state.choice.door) return; a.classList.remove('knock'); void a.offsetWidth; a.classList.add('knock'); try{ footstep(.25); setTimeout(()=>footstep(.25),260) }catch(e){}
    a._n=(a._n||0)+1; if(a._n>=2){ setTimeout(()=>{ try{ creak() }catch(e){} a.classList.add('open'); applyChoice('door','yes',null,700) },600) } return }
  if(act==='k7bread'){ if(a.classList.contains('bit')) return; a.classList.add('bit'); try{ footstep(.06) }catch(e){} return }
  if(act==='k7chest'){ if(state.choice.hide||ill._hiding) return; const jk=ill.querySelector('.k7jack'); if(jk) DRAG.k7.auto(jk,ill); return }
  if(act==='k8hen'){ if(state.choice.egg||a._busy) return; a._busy=true; a.dataset.f=1; try{ miniDing(.1) }catch(e){}
    setTimeout(()=>{ a.dataset.f=2; const r=jPct(ill,a,.35,.75); jFly(ill,'k8egg',r,jPct(ill,ill.querySelector('.k8basket'),.5,.35),{w:2.6,ms:800,end:.8,arc:8}) },500);
    setTimeout(()=>{ a.dataset.f=0; a._busy=false; a._n=(a._n||0)+1; if(a._n>=3){ const bk=ill.querySelector('.k8basket'); bk.src='img/406094325d47.webp'; applyChoice('egg','yes',null,300) } },1400); return }
  if(act==='k12chop'||act==='k12key'){ if(act==='k12key'){ const kk=ill.querySelector('.k12'); const seq=(kk.dataset.seq||'').split(','); k12Press(ill,seq[+kk.dataset.hits||0]) } else k12Press(ill,null); return }
  if(act==='k9loot'){ if(state.choice.loot||ill._looting) return; ill._looting=true; const v=a.dataset.v;
    ill.querySelectorAll('.k8pk').forEach(x=>{ if(x!==a) x.classList.add('quiet') }); a.classList.add('picked'); { const pk=ill.querySelector('.k9pick'); if(pk) pk.classList.add('tk','tk-'+v) } try{ miniDing(.15) }catch(e){}
    sndTimers.push(setTimeout(()=>{ try{ footstep(.1) }catch(e){} applyChoice('loot',v,null,0) },650)); return }
  if(act==='k13harp'){ const sp=e.target.closest('span'); const i=sp?+sp.dataset.i:Math.floor(Math.random()*6); fnHarp(i); if(sp){ sp.classList.remove('pl'); void sp.offsetWidth; sp.classList.add('pl') }
    const p=jPct(ill,a,.5,.2); const n=document.createElement('span'); n.className='k13note'; n.textContent=['♪','♫','♩'][i%3]; n.style.left=(p[0]+(Math.random()-.5)*6)+'%'; n.style.top=p[1]+'%'; ill.appendChild(n); setTimeout(()=>n.remove(),1600); return }
  if(act==='k13egg'){ const p=jPct(ill,a,.5,.3); jFly(ill,'egg1',p,[p[0]+(Math.random()-.5)*6,p[1]-22],{w:2.4,ms:900,end:1.3,arc:-4}); try{ miniDing(.15) }catch(e){} return }
  if(act==='k4sway'){ a.classList.remove('sway'); void a.offsetWidth; a.classList.add('sway'); return }
  if(JACT[act]){ JACT[act](a,ill,e); return }
  if(act==='next') go(state.page+1);
  if(act==='prev') go(state.page-1);
  if(act==='restart'){state.choice={};window.MB_RUN=Date.now().toString(36)+Math.random().toString(36).slice(2,7);go(0)}
  if(act==='close') closeBook();
  if(act==='closebook') closeToBack();
  if(act==='girl'){a.classList.remove('swish');void a.offsetWidth;a.classList.add('swish')}
  if(act==='lantern'){ill.classList.toggle('lit')}
  if(act==='bird'){ a.classList.add('go') }
  if(act==='door'){ [ill.querySelector('.eyes'),ill.querySelector('.doorwrap')].forEach(el=>{ el.classList.remove('now'); void el.offsetWidth; el.classList.add('now') }) }
  if(act==='putdown'){ setPose(a,IMG.g_shy,false) }
  if(act==='sunset'){ ill.getAnimations({subtree:true}).forEach(an=>{ if(an.playState!=='finished') an.playbackRate=7 }); setTimeout(()=>ill.getAnimations({subtree:true}).forEach(an=>an.playbackRate=1),3000) }
  if(act==='stoke'){ ill.classList.add('stoke'); clearTimeout(ill._st); ill._st=setTimeout(()=>ill.classList.remove('stoke'),2200) }
  if(act==='water'){ const r=ill.getBoundingClientRect(); const m=document.createElement('img'); m.className='riptap'; m.src=IMG[Math.random()<.5?'rip1':'rip2']; m.style.left=((e.clientX-r.left)/r.width*100)+'%'; m.style.top=((e.clientY-r.top)/r.height*100)+'%'; ill.appendChild(m); setTimeout(()=>m.remove(),1500) }
  if(act==='star'){ a.classList.remove('pop'); void a.offsetWidth; a.classList.add('pop') }
  if(act==='kid'){ a.classList.remove('wave'); void a.offsetWidth; a.classList.add('wave') }
  if(act==='boat'){ a.classList.remove('rock'); void a.offsetWidth; a.classList.add('rock') }
  if(act==='kid14'){ a.classList.remove('hop'); void a.offsetWidth; a.classList.add('hop') }
  if(act==='crumble') crumble14(a,ill);
});
function crumble14(a,ill){ {
    a.classList.remove('shake'); void a.offsetWidth; a.classList.add('shake');
    const L=a.classList.contains('l'), st=document.createElement('span'); st.className='pebble14';
    st.style.left=(L?76.6:84.4)+'%'; st.style.top='35%'; st.style.setProperty('--dx',(L?'1':'-1')+'cqw'); st.style.setProperty('--dy','5.5cqw'); ill.appendChild(st);
    setTimeout(()=>{ st.remove(); const sp=document.createElement('img'); sp.className='splash14'; sp.src=IMG.rip2; sp.style.left=(L?78.3:83.2)+'%'; sp.style.top='47%'; ill.appendChild(sp); setTimeout(()=>sp.remove(),1500) },740);
  } }
book.addEventListener('click',e=>{
  const a=e.target.closest('[data-act]'); if(!a||e.target.closest('[data-choose]')) return;
  const act=a.dataset.act, ill=a.closest('.ill');
  if(act==='witchgo'){ if(ill.classList.contains('wgone')) return; ill.classList.add('wgone'); sndTimers.push(setTimeout(creak,1500)); return }
  if(act==='tooven'){ go(state.page+1); return }
  if(act==='enter17'){ if(state.choice.enter) return; [0,260].forEach(t=>sndTimers.push(setTimeout(()=>{ try{ footstep(.55) }catch(e){} },t))); for(let i=0;i<4;i++) sndTimers.push(setTimeout(()=>{ try{ footstep(.12+i*.04) }catch(e){} },900+i*380)); a.remove(); const M=ill.querySelector('.mom17'); sndTimers.push(setTimeout(()=>{ try{ creak() }catch(e){} M.classList.add('on','f1') },1500)); sndTimers.push(setTimeout(()=>{ M.classList.replace('f1','f2'); [0,200,400].forEach(t=>setTimeout(()=>{ try{ footstep(.15) }catch(e){} },t)) },3000)); sndTimers.push(setTimeout(()=>{ M.classList.replace('f2','f3'); try{ miniDing(.15) }catch(e){} applyChoice('enter','yes',null,300) },3900)); return }
  if(act==='exitdoor'){ if(ill.classList.contains('leaving')||!state.choice.free) return; ill.classList.add('leaving'); { const g=ill.querySelector('.chr2[aria-label="그레텔"]'); if(g){ swapToSpr(g,'gwalk4',4,{dur:.66,k:1.02,flip:true}); g.style.transition='left 2.1s linear, opacity .5s ease 1.7s'; g.style.left='38%'; g.style.opacity='0' } } try{ creak() }catch(e){} for(let i=0;i<6;i++) sndTimers.push(setTimeout(()=>footstep(.12),i*340)); sndTimers.push(setTimeout(()=>go(state.page+1),2300)); return }
  if(act==='kidwave'){ if(a._w) return; a._w=1; const sp=a.querySelector('.spr'); [1,2,1,2,0].forEach((f,i)=>setTimeout(()=>{ sprFrame(sp,f); if(i===4) a._w=0 },i*280)); return }
  if(act==='ring'){ a.classList.remove('ding'); void a.offsetWidth; a.classList.add('ding'); bellChime() }
  if(act==='guide'){ a.classList.remove('bow'); void a.offsetWidth; a.classList.add('bow') }
  if(act==='lamp'){ ill.classList.add('lit13'); clearTimeout(ill._lt); ill._lt=setTimeout(()=>ill.classList.remove('lit13'),2500) }
  if(act==='opendoor'){ ill.classList.add('opened') }
  if(act==='witch'){
    const treats=['candy1','candy2','candy3','candy5','cookie','candy4'];
    const ir=ill.getBoundingClientRect(), w=(a.querySelector('img.wst')||a).getBoundingClientRect();
    const g=book.querySelector(':scope > .spread .chr2[aria-label="그레텔"]'); const gr=g?[g.querySelector(':scope > img.on'),g.querySelector('.spr')].filter(Boolean).map(x=>x.getBoundingClientRect()).find(r=>r.width>0)||w:w;
    const sx=w.left+w.width*.06, sy=w.top+w.height*.42, ex=gr.left+gr.width*.55, ey=gr.top+gr.height*.64;
    const t=document.createElement('span'); t.className='treat2'; t.style.left=((sx-ir.left)/ir.width*100)+'%'; t.style.top=((sy-ir.top)/ir.height*100)+'%';
    t.innerHTML=`<img src="${IMG[treats[(a._n=(a._n||0)+1)%treats.length]]}" alt="">`; ill.appendChild(t);
    const dx=ex-sx, dy=ey-sy, up=-Math.max(40,ir.height*.12);
    t.animate([{transform:'translate(-50%,-50%) scale(.6)',opacity:0},{transform:'translate(-50%,-50%) scale(1)',opacity:1,offset:.1},{transform:`translate(calc(-50% + ${dx*.5}px),calc(-50% + ${dy*.5+up}px)) scale(1.1)`,offset:.5},{transform:`translate(calc(-50% + ${dx}px),calc(-50% + ${dy}px)) scale(.75)`,opacity:1,offset:.92},{transform:`translate(calc(-50% + ${dx}px),calc(-50% + ${dy+6}px)) scale(.6)`,opacity:0}],{duration:1100,easing:'cubic-bezier(.3,.1,.6,1)',fill:'forwards'});
    setTimeout(()=>{ t.remove(); if(g){ g.animate([{translate:'0 0'},{translate:'0 1.2%'},{translate:'0 0'}],{duration:260}) } },1100);
  }
  if(act==='cookie'){ a.classList.remove('spin'); void a.offsetWidth; a.classList.add('spin') }
  if(act==='pose'){ a.classList.remove('hop2'); void a.offsetWidth; a.classList.add('hop2'); return; const imgs=[...a.querySelectorAll('img')], i=imgs.findIndex(m=>m.classList.contains('on')); imgs[i].classList.remove('on'); a.classList.remove('flip'); imgs[(i+1)%imgs.length].classList.add('on') }
  if(act==='smoke'){ const sm=ill.querySelector('.smoke'); for(let k=0;k<3;k++){ const m=document.createElement('img'); m.src=IMG.smoke; m.className='big'; m.style.animationDelay=k*.25+'s'; m.style.setProperty('--sw',sm.dataset.big||'10cqw'); sm.appendChild(m); setTimeout(()=>m.remove(),3200) } }
  if(act==='rabbit'){
    const words=['깡총!','쫑긋','안녕?'];
    const b=document.createElement('span');b.className='bubble';b.style.cssText='left:20.5%;top:64%';b.textContent=words[Math.floor(Math.random()*words.length)];ill.appendChild(b);
    for(let k=0;k<3;k++){const h=document.createElement('span');h.className='heart';h.style.cssText=`left:${19+k*2}%;top:70%;--hx:${(k-1)*1.4}em;animation-delay:${k*.12}s`;h.innerHTML=ICON.heart;ill.appendChild(h);setTimeout(()=>h.remove(),1700)}
    setTimeout(()=>b.remove(),1500);
  }
});
reader.addEventListener('click',e=>{if(e.target.closest('.close'))closeBook()});
window.addEventListener('keydown',e=>{
  if(reader.hidden) return;
  if(e.key==='ArrowRight'){ const cp=pagesFor(state.story)[state.page]; if(cp&&cp.kind==='fin'){ closeToBack(); return } if(canGo(state.page+1)) go(state.page+1); else if(!state.busy) shakeChoices() }
  if(e.key==='ArrowLeft') go(state.page-1);
  if(e.key==='Escape') closeBook();
});

/* ===== 기본 ===== */
'use strict';

// Use the existing art and character registry. The original routes stay intact.
IMG.ghRoom='img/9b3512d169f0.webp';
const GH_SHEETS={dry:'img/797e7ef9b219.webp',alive:'img/e80f16311f81.webp',gift:'img/5eefdedbc319.webp',share:'img/751b6e0d2b87.webp'};
const GH_CROP={
 channel:['dry',118,32,1534,153], valve:['dry',1485,224,244,208],
 piece0:['dry',75,245,410,166],piece1:['dry',555,245,420,166],piece2:['dry',1035,245,413,166],
 dry:['dry',145,435,340,445],alive:['alive',10,300,385,550],
 bag:['gift',180,80,485,390],bagFull:['gift',742,70,371,400],
 seed:['gift',1330,145,175,115],pod:['gift',170,445,380,360],
 basket:['gift',1220,480,485,350],food:['share',125,60,745,450]
};
function ghSprite(key,cls='',style=''){
 const [sheet,x,y,w,h]=GH_CROP[key];
 return `<span class="gh-sprite ${cls}" style="--gh-ratio:${w}/${h};${style}"><img src="${GH_SHEETS[sheet]}" alt="" draggable="false" style="left:${-x/w*100}%;top:${-y/h*100}%;width:${1774/w*100}%;height:${887/h*100}%"></span>`;
}
function ghChar(key,cls,style){return nj(key,'gh-char '+cls,style)}
function ghTimer(ill,ms,fn){sndTimers.push(setTimeout(()=>{if(ill.isConnected)fn()},ms))}
function ghStatus(ill,message){const el=ill.querySelector('.gh-status');if(el)el.textContent=message}
function ghPing(){try{miniDing(.12)}catch(e){}}
function ghStateText(text,need,result){return text+(state.choice[need]?` <span class="res">${result}</span>`:'')}

function ghKitchenActors(peek){return `<div class="jr-gate"></div>`+
 (peek?ghChar('giant_talk','gh-kitchen-giant','left:44%;bottom:4%;height:82%'):ghChar('giant_talk','gh-kitchen-giant gh-mirror','left:25%;bottom:4%;height:82%'))+
 `<img class="jk-eggbasket" src="${AIMG.basket1}" alt="황금알" draggable="false"><img class="k9it harp" src="${IMG.harp9}" alt="황금 하프" draggable="false"><img class="k9it hen" src="${IMG.hen9}" alt="암탉" draggable="false">`+
 (peek?`<img class="jk-room-chest peek jk-peek2" src="${IMG.jchest}" alt="상자 속에서 내다보는 잭" draggable="false">`
  :`<img class="jk-room-chest open" src="${IMG.jackChestOpen}" alt="열린 나무 상자" draggable="false">`+ghChar('jack_base_stand','gh-kitchen-jack','left:66%;bottom:2%;height:47%'));
}

function ghGate(){return {kind:'scene',img:'k7',ar:2,visualPage:8,jrScene:'fork',need:'jrPath',tx:[3,2,43],
 text:()=> '황금알이 바구니에 쌓이자 거인은 창밖을 바라보며 길게 한숨을 쉬었어요. “온실 콩나무가 다 시들어 가는구나… 이를 어쩌면 좋담.” 상자 틈으로 내다보던 잭은 망설였어요. 보물에 다가갈까요, 아니면 용기를 내 거인에게 말을 걸어 볼까요?'+(state.choice.jrPath==='greenhouse'?' <span class="res">잭은 조심스레 상자에서 나왔어요. “저… 시든 콩나무라면 제가 돌볼 수 있어요. 우리 집 밭에서 콩을 키워 봤거든요!”</span>':state.choice.jrPath?' <span class="res">잭은 거인이 잠들기를 기다렸어요.</span>':''),
 fx:()=>ghKitchenActors(true)+`<button class="gh-hotspot gh-treasure-choice" data-act="gh-path" data-v="treasure" aria-label="보물에 다가가기"><span>보물에 다가가기</span></button><button class="gh-hotspot gh-talk-choice" data-act="gh-path" data-v="greenhouse" aria-label="거인에게 말 걸기"><span>거인에게 말 걸기</span></button>`
}}

const GH_GAPS=[9,39,69],GH_FIXED=[[0,9],[22,39],[52,69],[82,100]];
function ghChannel(complete=false){
 const fragment=(start,end,cls,extra='')=>`<span class="gh-channel-window ${cls}" style="left:${start}%;width:${end-start}%" ${extra}>${ghSprite('channel','',`position:absolute;top:0;left:${-start/(end-start)*100}%;width:${100/(end-start)*100}%;height:100%`)}</span>`;
 return `<div class="gh-channel" aria-label="나무 물길">`+GH_FIXED.map(([a,b])=>fragment(a,b,'')).join('')+
 GH_GAPS.map((a,i)=>`<button class="gh-hole${complete?' filled':''}" ${complete?'disabled':''} data-act="gh-hole" data-slot="${i}" aria-label="물길의 ${i+1}번째 빈 홈" aria-pressed="${complete}" style="left:${a}%;width:13%">${ghSprite('channel','gh-channel-patch',`position:absolute;top:0;left:${-a/13*100}%;width:${100/13*100}%;height:100%`)}</button>`).join('')+`</div>`;
}
function ghPlants(alive=false){return [44,62,80].map((x,i)=>`<span class="gh-plant" style="left:${x}%;--gh-delay:${i*.3}s">${ghSprite('dry','gh-dry','position:absolute;inset:0;width:100%;height:100%')}${ghSprite('alive','gh-alive','position:absolute;inset:0;width:100%;height:100%;'+(alive?'opacity:1':''))}</span>`).join('')}
function ghWaterLines(){return `<svg class="gh-water-lines" viewBox="0 0 1000 500" preserveAspectRatio="none" aria-hidden="true"><path class="gh-stream-main" d="M932 220 V244 H480"/><path class="gh-stream-drop d0" d="M485 265 V340"/><path class="gh-stream-drop d1" d="M665 265 V340"/><path class="gh-stream-drop d2" d="M845 265 V340"/></svg>`}
function ghGreenhouse(mode){
 const C=state.choice, solved=mode!=='repair'||!!C.ghWater, alive=mode==='gift'||!!C.ghBloom;
 return `<div class="jr-greenhouse gh-${mode}${solved?' repaired flowing':''}${alive?' blooming':''}" data-selected="">`+
 ghChannel(solved)+ghPlants(alive)+ghWaterLines()+
 `<button class="gh-valve${solved?' open':''}" data-act="gh-valve" aria-label="물길 밸브 돌리기" aria-pressed="${solved}">${ghSprite('valve')}</button>`+
 ghChar(mode==='gift'?'jack_garden_offer_basket':mode==='recover'?'jack_garden_happy':'jack_base_stand','gh-garden-jack','left:8%;bottom:6%;height:46.5%')+
 (mode==='repair'&&!solved?[0,1,2].map((i)=>`<button class="gh-piece gh-draggable" data-act="gh-piece" data-piece="${i}" aria-label="나무 조각 ${i+1} 집기" aria-pressed="false" style="left:${27+i*14}%;bottom:4%">${ghSprite('piece'+i)}</button>`).join(''):'')+
 (mode==='recover'?`<button class="gh-hotspot gh-bloom-target" data-act="gh-bloom" aria-label="콩나무 돌보기"><span>${alive?'건강하게 자란 콩나무':'처진 잎을 살펴보기'}</span></button>`:'')+
 `<p class="gh-status" role="status" aria-live="polite">${mode==='repair'?(solved?'물길이 이어졌어요.': '나무 조각을 홈에 끼운 뒤, 밸브를 돌려 보세요.') :mode==='recover'?(alive?'잎이 다시 고개를 들었어요.':'처진 잎을 눌러 콩나무를 돌봐 주세요.'):'콩깍지를 따서 바구니에 담아 보세요.'}</p></div>`;
}
function ghGiftScene(){
 const C=state.choice, pods=C.ghPods||[],seeds=C.ghSeeds||[];
 if(!C.ghHarvest) return ghGreenhouse('gift')+[0,1,2].map((i)=>`<button class="gh-pod${pods.includes(i)?' used':''}" data-act="gh-pod" data-pod="${i}" aria-label="콩깍지 ${i+1} 수확하기" style="left:${48+i*18}%;top:${63+(i%2)*6}%">${ghSprite('pod')}</button>`).join('');
 return `<div class="jr-greenhouse gh-gift-beans"></div>`+
 ghChar('jack_base_talk','gh-gift-jack','left:19%;bottom:6%;height:46.5%')+
 ghChar('giant_talk','gh-gift-giant','left:45%;bottom:5%;height:78%')+
 `<button class="gh-bag" data-act="gh-bag" aria-label="마법 콩을 담을 주머니">${ghSprite(C.ghGift?'bagFull':'bag')}</button>`+
 [0,1,2].map(i=>`<button class="gh-seed gh-draggable${seeds.includes(i)?' used':''}" data-act="gh-seed" data-seed="${i}" aria-label="마법 콩 ${i+1} 주머니에 담기" style="left:${49.8+i*2}%;top:${40+(i%2)*1.5}%">${ghSprite('seed')}</button>`).join('')+
 `<p class="gh-status" role="status" aria-live="polite">${C.ghGift?'마법 콩 세 알을 담았어요.':'거인이 건넨 콩 세 알을 주머니에 넣어 주세요.'}</p>`;
}
function ghShareScene(){
 const C=state.choice, shared=C.ghShared||[];
 const people=[['mother_receive',45,58,'엄마'],['grandfather_offer_empty',64,61,'할아버지'],['girl_receive',82,38,'아이']];
 return `<div class="jr-greenhouse gh-home${C.ghShare?' shared':''}"></div>`+
 [58,73,86].map((x,i)=>`<img class="gh-home-plant" src="${IMG.jst3}" alt="콩나무" draggable="false" style="left:${x}%;height:${28+i*3}%;bottom:13%">`).join('')+
 ghChar('jack_base_talk','gh-home-jack','left:23%;bottom:6%;height:46.5%')+
 people.map(([key,x,h,label],i)=>`<button class="gh-person${shared.includes(i)?' received':''}" data-act="gh-share" data-person="${i}" aria-label="${label}에게 콩 나누기" aria-pressed="${shared.includes(i)}" style="left:${x}%;height:${h}%;bottom:6%"><img src="${NIMG[key]}" alt="${label}" draggable="false">${shared.includes(i)?ghSprite('pod','gh-received-pod'):''}</button>`).join('')+
 `<button class="gh-food" data-act="gh-share-next" aria-label="바구니의 콩을 이웃에게 나누기">${ghSprite('food')}</button>`+
 `<p class="gh-status" role="status" aria-live="polite">${C.ghShare?'마법 콩은 마을의 새로운 시작이 되었어요.':'엄마와 이웃을 눌러, 수확한 콩을 나누어 주세요.'}</p>`;
}

function ghPages(){return [
 {kind:'scene',img:'k7',ar:2,visualPage:6,jrScene:'request',need:'ghEnter',tx:[3,2,43],
  text:()=>ghStateText('거인은 깜짝 놀라 눈을 끔뻑였지만, 곧 커다란 손으로 온실 쪽을 가리켰어요. “정말이냐? 물길이 망가져서 콩나무가 모두 시들고 있단다.” 잭은 고개를 끄덕였어요. “제가 한번 살펴볼게요!” 문을 열고 온실로 가 볼까요?','ghEnter','잭과 거인은 함께 온실로 향했어요.'),
  fx:()=>ghKitchenActors()+`<button class="gh-hotspot gh-greenhouse-door" data-act="gh-enter" aria-label="문을 열고 온실로 가기"><span>온실로 가기</span></button>`},
 {kind:'scene',img:'ghRoom',ar:2,visualPage:100,jrScene:'repair',need:'ghWater',tx:[4,4,38],
  text:()=>ghStateText('커다란 물통에는 물이 가득했지만, 나무 물길 세 군데가 끊겨 있었어요. “그래서 화분까지 물이 닿지 않았구나!”','ghWater','쏴아— 물이 막힘없이 흘러가기 시작했어요.'),fx:()=>ghGreenhouse('repair')},
 {kind:'scene',img:'ghRoom',ar:2,visualPage:101,jrScene:'recover',need:'ghBloom',tx:[4,4,38],
  text:()=>ghStateText('시원한 물이 마른 흙을 적셨어요. 잭이 처진 잎을 조심스레 살펴보자, 잎사귀가 하나둘 고개를 들기 시작했어요. “조금만 더 힘을 내!”','ghBloom','콩나무는 싱싱한 잎을 펼쳤고, 초록 콩깍지가 주렁주렁 열렸어요.'),fx:()=>ghGreenhouse('recover')},
 {kind:'scene',img:'ghRoom',ar:2,visualPage:102,jrScene:'gift',need:'ghGift',tx:[4,4,39],
  text:()=>state.choice.ghHarvest?ghStateText('“온실을 살려 줘서 고맙구나.” 거인은 잭에게 마법 콩 세 알을 건넸어요. “이 콩을 땅에 심고 정성껏 돌보렴. 네가 나눈 친절처럼 풍성하게 자랄 거야.”','ghGift','잭은 콩이 든 주머니를 꼭 쥐고, 거인과 다음 만남을 약속했어요.'):'잭은 잘 익은 콩깍지를 하나씩 따서 바구니에 담았어요. 온실에는 다시 생기가 가득했어요. “이제 다른 화분에도 물을 나눠 줄 수 있겠네요!”',fx:()=>ghGiftScene()},
 {kind:'scene',img:'k2bg',ar:2,visualPage:103,jrScene:'share',need:'ghShare',tx:[5,4,42],
  text:()=>ghStateText('거인과 인사를 나눈 잭은 콩나무를 타고 집으로 돌아왔어요. 선물 받은 콩을 엄마와 심자, 날마다 먹을 콩이 넉넉히 열렸어요. 잭은 이웃에게도 수확을 나누었어요.','ghShare','서로를 돕는 마음이 마을을 풍요롭게 했고, 잭에게는 구름 위의 새 친구도 생겼어요.'),fx:()=>ghShareScene()},
 {kind:'fin',visualPage:104,jrScene:'greenhouse-end'}
]}

const jackOriginalPages=pageJack;
pageJack=function(){
 const original=jackOriginalPages().map((p,i)=>({...p,visualPage:i}));
 const shared=original.slice(0,8),gate=ghGate();
 if(state.choice.jrPath==='greenhouse')return [...shared,gate,...ghPages()];
 return [...shared,gate,...original.slice(8)];
};
const ghOriginalRender=render;
render=function(i){
 const p=pagesFor(state.story)[i],el=ghOriginalRender(i);
 if(state.story==='jack'){
  el.dataset.page=p.visualPage??i;el.dataset.jrScene=p.jrScene||'original';
  if(p.kind==='fin'){
   const sub=el.querySelector('.crsub');if(sub)sub.textContent=state.choice.jrPath==='greenhouse'?'구름 위 정원사와 마법의 콩':state.choice.loot==='harp'?'마을에 퍼진 하프 노래':'황금알을 품고 돌아온 잭';
   if(state.choice.jrPath==='greenhouse'){const pic=el.querySelector('.finpic');if(pic)pic.style.backgroundImage=`url(${IMG.k2bg})`;}
  }
 }
 return el;
};
const ghOriginalForget=forgetAfter;
forgetAfter=function(to){
 const pages=state.story==='jack'?pagesFor('jack'):null;ghOriginalForget(to);
 if(!pages)return;
 const gift=pages.findIndex(p=>p.need==='ghGift'),share=pages.findIndex(p=>p.need==='ghShare');
 if(gift<0||to<gift){delete state.choice.ghPods;delete state.choice.ghHarvest;delete state.choice.ghSeeds;}
 if(share<0||to<share)delete state.choice.ghShared;
};

function ghReplaceCurrent(){const old=book.querySelector(':scope > .spread');if(old)old.replaceWith(render(state.page));pageShown();dots();}
function ghFly(ill,el,to,key='pod',duration=700){
 const r=ill.getBoundingClientRect(),b=el.getBoundingClientRect(),dest=to.getBoundingClientRect();
 const span=document.createElement('span');span.className='gh-fly';span.style.cssText=`left:${b.left-r.left}px;top:${b.top-r.top}px;width:${Math.max(24,b.width)}px;`;
 span.innerHTML=ghSprite(key);ill.appendChild(span);
 const px=to.classList.contains('gh-person')?.14:to.classList.contains('gh-garden-jack')?.78:.5;
 const py=to.classList.contains('gh-person')?(to.dataset.person==='2'?.49:.38):to.classList.contains('gh-garden-jack')?.28:to.classList.contains('gh-bag')?.15:.45;
 const dx=dest.left+dest.width*px-b.left-b.width*.5,dy=dest.top+dest.height*py-b.top-b.height*.5;
 span.animate([{transform:'translate(0,0) scale(1)',opacity:1},{transform:`translate(${dx*.5}px,${dy*.5-45}px) scale(.75)`,opacity:1,offset:.5},{transform:`translate(${dx}px,${dy}px) scale(.35)`,opacity:0}],{duration,easing:'ease-in-out',fill:'forwards'});
 ghTimer(ill,duration,()=>span.remove());
}
function ghPlacePiece(ill,piece,hole){
 if(!piece||!hole||piece.classList.contains('used')||hole.classList.contains('filled'))return;
 piece.classList.add('used');piece.classList.remove('selected');piece.style.translate='';
 hole.classList.add('filled');hole.disabled=true;hole.setAttribute('aria-pressed','true');ill.querySelector('.jr-greenhouse').dataset.selected='';
 const n=ill.querySelectorAll('.gh-hole.filled').length;ghPing();
 ghStatus(ill,n===3?'물길이 모두 이어졌어요. 이제 밸브를 돌려 주세요.':'나무 조각 '+n+'개를 끼웠어요.');
 if(n===3)ill.querySelector('.jr-greenhouse').classList.add('repaired');
}
function ghCollectSeed(ill,seed){
 if(seed.classList.contains('used'))return;
 const id=+seed.dataset.seed, bag=ill.querySelector('.gh-bag');
 ghFly(ill,seed,bag,'seed');seed.classList.add('used');seed.style.translate='';
 const set=state.choice.ghSeeds||(state.choice.ghSeeds=[]);if(!set.includes(id))set.push(id);ghPing();
 ghStatus(ill,`마법 콩 ${set.length}알을 담았어요.`);
 if(set.length===3)ghTimer(ill,750,()=>{bag.innerHTML=ghSprite('bagFull');applyChoice('ghGift','yes',null,0);ghStatus(ill,'마법 콩 세 알을 담았어요. 집으로 돌아가 볼까요?')});
}

Object.assign(JACT,{
 'gh-path'(a,ill){
  if(state.busy||ill._ghRouting)return;ill._ghRouting=true;
  for(const k of ['loot','escape','chase','descend','chop','ghEnter','ghWater','ghBloom','ghGift','ghShare','ghPods','ghHarvest','ghSeeds','ghShared'])delete state.choice[k];
  applyChoice('jrPath',a.dataset.v,null,0);dots();ghPing();
  a.classList.add('chosen');ghTimer(ill,850,()=>go(state.page+1));
 },
 'gh-enter'(a,ill){if(state.choice.ghEnter)return;a.classList.add('chosen');try{creak()}catch(e){}applyChoice('ghEnter','yes',null,0);ghTimer(ill,700,()=>go(state.page+1));},
 'gh-piece'(a,ill){if(a._ghSuppress||a.classList.contains('used'))return;const selected=!a.classList.contains('selected');ill.querySelectorAll('.gh-piece').forEach(x=>{x.classList.remove('selected');x.setAttribute('aria-pressed','false')});a.classList.toggle('selected',selected);a.setAttribute('aria-pressed',String(selected));ill.querySelector('.jr-greenhouse').dataset.selected=selected?a.dataset.piece:'';ghStatus(ill,selected?'빈 홈을 누르거나, 조각을 끌어 끼워 주세요.':'나무 조각을 집어 주세요.');},
 'gh-hole'(a,ill){const piece=ill.querySelector('.gh-piece.selected');if(!piece){ghStatus(ill,'아래 나무 조각을 먼저 집어 주세요.');return}ghPlacePiece(ill,piece,a);},
 'gh-valve'(a,ill){
  if(state.choice.ghWater)return;
  if(ill.querySelectorAll('.gh-hole.filled').length<3){ghStatus(ill,'아직 빈 홈이 있어요. 물길부터 이어 주세요.');ill.querySelectorAll('.gh-hole:not(.filled)').forEach(x=>x.animate([{opacity:1},{opacity:.25},{opacity:1}],{duration:550}));return}
  if(ill._ghWater)return;ill._ghWater=true;a.classList.add('open');a.setAttribute('aria-pressed','true');ill.querySelector('.jr-greenhouse').classList.add('flowing');try{creak()}catch(e){}
  ghStatus(ill,'쏴아— 물이 화분까지 흘러가요.');ghTimer(ill,1600,()=>applyChoice('ghWater','yes',null,0));
 },
 'gh-bloom'(a,ill){if(state.choice.ghBloom||ill._ghBloom)return;ill._ghBloom=true;ill.querySelector('.jr-greenhouse').classList.add('blooming');ghPing();ghStatus(ill,'잎이 천천히 고개를 들고 있어요.');ghTimer(ill,1800,()=>{applyChoice('ghBloom','yes',null,0);ghStatus(ill,'싱싱한 잎이 활짝 펼쳐졌어요.')});},
 'gh-pod'(a,ill){if(a.classList.contains('used'))return;const set=state.choice.ghPods||(state.choice.ghPods=[]),id=+a.dataset.pod;if(set.includes(id))return;set.push(id);ghFly(ill,a,ill.querySelector('.gh-garden-jack'));a.classList.add('used');ghPing();ghStatus(ill,`콩깍지 ${set.length}개를 수확했어요.`);if(set.length===3)ghTimer(ill,850,()=>{state.choice.ghHarvest='yes';ghReplaceCurrent()});},
 'gh-seed'(a,ill){if(!a._ghSuppress)ghCollectSeed(ill,a);},
 'gh-bag'(a,ill){const seed=ill.querySelector('.gh-seed:not(.used)');if(seed)ghCollectSeed(ill,seed);},
 'gh-share'(a,ill){
  if(a.classList.contains('received'))return;const set=state.choice.ghShared||(state.choice.ghShared=[]),id=+a.dataset.person;if(set.includes(id))return;set.push(id);
  ghFly(ill,ill.querySelector('.gh-food'),a);a.classList.add('received');a.setAttribute('aria-pressed','true');a.insertAdjacentHTML('beforeend',ghSprite('pod','gh-received-pod'));ghPing();
  ghStatus(ill,['엄마에게 콩을 나누었어요.','할아버지에게 콩을 나누었어요.','아이에게 콩을 나누었어요.'][id]);
  if(set.length===3)ghTimer(ill,750,()=>{applyChoice('ghShare','yes',null,0);ghStatus(ill,'나눌수록 풍성해지는 마을이 되었어요.')});
 },
 'gh-share-next'(a,ill){const next=ill.querySelector('.gh-person:not(.received)');if(next)JACT['gh-share'](next,ill);}
});

// Native pointer drag with click/keyboard alternatives for the same actions.
let ghDrag=null;
book.addEventListener('pointerdown',e=>{
 const el=e.target.closest('.gh-draggable');if(!el||state.busy||e.button!==0||el.classList.contains('used'))return;
 e.preventDefault();e.stopPropagation();const ill=el.closest('.ill');ghDrag={el,ill,x:e.clientX,y:e.clientY,id:e.pointerId,moved:false};el.classList.add('held');try{el.setPointerCapture(e.pointerId)}catch(err){}
});
window.addEventListener('pointermove',e=>{
 const d=ghDrag;if(!d||d.id!==e.pointerId)return;if(!d.el.isConnected){ghDrag=null;return}
 const dx=e.clientX-d.x,dy=e.clientY-d.y;if(Math.hypot(dx,dy)>5)d.moved=true;if(!d.moved)return;
 d.el.style.translate=`${dx}px ${dy}px`;
 const targets=d.ill.querySelectorAll(d.el.classList.contains('gh-seed')?'.gh-bag':'.gh-hole:not(.filled)');
 targets.forEach(x=>{const b=x.getBoundingClientRect();x.classList.toggle('near',e.clientX>=b.left-12&&e.clientX<=b.right+12&&e.clientY>=b.top-20&&e.clientY<=b.bottom+20)});
});
function ghEndDrag(e,cancel=false){
 const d=ghDrag;if(!d||e.pointerId!==d.id)return;ghDrag=null;d.el.classList.remove('held');
 if(d.moved&&!cancel){const target=d.ill.querySelector('.near');if(target){if(d.el.classList.contains('gh-seed'))ghCollectSeed(d.ill,d.el);else ghPlacePiece(d.ill,d.el,target)}}
 d.ill.querySelectorAll('.near').forEach(x=>x.classList.remove('near'));d.el.style.translate='';
 if(d.moved||cancel){d.el._ghSuppress=true;setTimeout(()=>{d.el._ghSuppress=false},60)}
}
window.addEventListener('pointerup',e=>ghEndDrag(e));window.addEventListener('pointercancel',e=>ghEndDrag(e,true));

/* ===== jack-polish-js ===== */
IMG.sbBoat='img/284b36781f14.webp';IMG.sbFront='img/be138711cc3d.webp';IMG.puff1='img/2cbc4d88ec1b.webp';IMG.puff2='img/a5bb5d241c61.webp';IMG.kstump='img/428513d39270.webp';IMG.ktop='img/613ae502ac2d.webp';IMG.cloudband='img/8d736380e1e0.webp';
/* ---- greenhouse: water ---- */
const GHW_SP=[48.3,65.7,83.5];
ghWaterLines=function(){
  return `<span class="ghw-chan"><i></i></span>`+GHW_SP.map((x,i)=>
    `<span class="ghw-pour" style="left:${x}%;--d:${(i*.28).toFixed(2)}s"><i></i></span>`+
    `<span class="ghw-wet" style="left:${x+1.6}%;--d:${(i*.28).toFixed(2)}s"></span>`+
    `<span class="ghw-splash" style="left:${x+0.2}%;--d:${(i*.28).toFixed(2)}s">${[0,1,2,3,4,5].map(k=>`<b style="--k:${k}"></b>`).join('')}</span>`).join('');
};
/* ---- greenhouse: pods hang from the plants ---- */
const GH_PODS=[[46.6,57.5,30],[71.6,59,62],[83.4,57,34]];
const ghGiftSceneOrig=ghGiftScene;
ghGiftScene=function(){
  const C=state.choice;
  if(!C.ghHarvest){ const pods=C.ghPods||[];
    return ghGreenhouse('gift')+GH_PODS.map(([x,y,r],i)=>`<button class="gh-pod hang${pods.includes(i)?' used':''}" data-act="gh-pod" data-pod="${i}" aria-label="콩깍지 ${i+1} 따기" style="left:${x}%;top:${y}%;--r:${r}deg;--dl:${-i*.7}s"><span class="podsw">${ghSprite('pod')}</span></button>`).join('');
  }
  let h=ghGiftSceneOrig();
  // seeds rest together in the giant's open palm
  [[49.75,40.7,-18],[50.55,40.1,12],[51.3,40.8,-4]].forEach(([x,y,r],i)=>{ h=h.replace(new RegExp(`(data-seed="${i}"[^>]*style=")left:[^;]*;top:[^"]*"`),`$1left:${x}%;top:${y}%;--r:${r}deg"`) });
  return `<span class="gh-palmglow" style="left:51.1%;top:41.4%"></span>`+h;
};
JACT['gh-pod']=function(a,ill){
  if(a.classList.contains('used')||a.classList.contains('pluck')) return;
  const set=state.choice.ghPods||(state.choice.ghPods=[]), id=+a.dataset.pod; if(set.includes(id)) return; set.push(id);
  a.classList.add('pluck'); ghPing();
  const pl=ill.querySelectorAll('.gh-plant')[id]; if(pl) pl.animate([{rotate:'0deg'},{rotate:'2.5deg'},{rotate:'-1.6deg'},{rotate:'0deg'}],{duration:600,easing:'ease-out'});
  const r=ill.getBoundingClientRect(), b=a.getBoundingClientRect();
  for(let k=0;k<4;k++){ const lf=document.createElement('span'); lf.className='ghw-leaf'; lf.style.left=((b.left-r.left)/r.width*100+1)+'%'; lf.style.top=((b.top-r.top)/r.height*100+1)+'%'; lf.style.setProperty('--x',(k%2?1:-1)*(1.5+k)+'cqw'); lf.style.setProperty('--rr',(k*90-120)+'deg'); ill.appendChild(lf); ghTimer(ill,1300,()=>lf.remove()) }
  ghTimer(ill,330,()=>{ const j=ill.querySelector('.gh-garden-jack'); ghFly(ill,a,j,'pod',750); a.classList.add('used');
    ghTimer(ill,720,()=>{ if(j) j.animate([{translate:'0 0'},{translate:'0 -1.4cqh'},{translate:'0 0'}],{duration:380,easing:'ease-out'}) }) });
  ghStatus(ill,`콩깍지 ${set.length}개를 땄어요.`);
  if(set.length===3) ghTimer(ill,1500,()=>{state.choice.ghHarvest='yes';ghReplaceCurrent()});
};
/* ---- sharing: Jack hands a bundle from his basket into each person's open hands ---- */
const GH_SHARE=[['mother_receive',40,58,'엄마',.12,.37,285/560],['grandfather_offer_empty',59,61,'할아버지',.095,.35,308/560],['girl_receive',80,38,'아이',.13,.43,227/420]];
function ghPalm(i){ const [k,x,h,l,fx,fy,ar]=GH_SHARE[i]; return [x+fx*h*ar*.5, 100-6-h+fy*h] }
function ghBundle(cls,st){ return `<span class="gh-bundle ${cls||''}" style="${st||''}">${[[-34,0,0],[-50,30,-12],[-20,58,6]].map(([r,x,y])=>`<span style="left:${x}%;top:${y}%;rotate:${r}deg">${ghSprite('pod')}</span>`).join('')}</span>` }
ghShareScene=function(){
  const C=state.choice, shared=C.ghShared||[];
  return `<div class="jr-greenhouse gh-home${C.ghShare?' shared':''}"></div>`+
    [[56,0],[71,1],[88,2]].map(([x,i])=>`<img class="gh-home-plant" src="${IMG.jst3}" alt="" draggable="false" style="left:${x}%;height:${26+i*3}%;bottom:30%">`).join('')+
    `<button class="gh-sharejack" data-act="gh-share-next" aria-label="바구니의 콩 나누기">${ghChar('jack_garden_offer_basket','gh-home-jack','left:0;bottom:0;height:100%')}</button>`+
    GH_SHARE.map(([key,x,h,label],i)=>`<button class="gh-person${shared.includes(i)?' received':''}" data-act="gh-share" data-person="${i}" aria-label="${label}에게 콩 나누기" aria-pressed="${shared.includes(i)}" style="left:${x}%;height:${h}%;bottom:6%"><img src="${NIMG[key]}" alt="${label}" draggable="false"></button>`).join('')+
    shared.map(i=>{ const [px,py]=ghPalm(i); return ghBundle('held',`left:${px}%;top:${py}%`) }).join('')+
    `<p class="gh-status" role="status" aria-live="polite">${C.ghShare?'마법 콩은 마을의 새로운 시작이 되었어요.':'엄마와 이웃을 눌러, 수확한 콩을 나누어 주세요.'}</p>`;
};
JACT['gh-share']=function(a,ill){
  if(a.classList.contains('received')) return;
  const set=state.choice.ghShared||(state.choice.ghShared=[]), id=+a.dataset.person; if(set.includes(id)) return; set.push(id);
  a.classList.add('received'); a.setAttribute('aria-pressed','true'); ghPing();
  const jk=ill.querySelector('.gh-sharejack'); if(jk) jk.animate([{rotate:'0deg'},{rotate:'4deg'},{rotate:'0deg'}],{duration:520,easing:'ease-in-out'});
  const [px,py]=ghPalm(id), x0=27.5, y0=58;
  const fly=document.createElement('div'); fly.innerHTML=ghBundle('fly',`left:${x0}%;top:${y0}%`); const f=fly.firstChild; ill.appendChild(f);
  const r=ill.getBoundingClientRect(), dx=(px-x0)/100*r.width, dy=(py-y0)/100*r.height;
  f.animate([{transform:'translate(0,0) scale(.85)'},{transform:`translate(${dx*.5}px,${dy*.5-r.height*.14}px) scale(1)`,offset:.5},{transform:`translate(${dx}px,${dy}px) scale(1)`}],{duration:720,easing:'ease-in-out',fill:'forwards'});
  ghTimer(ill,720,()=>{ f.classList.remove('fly'); f.classList.add('held'); f.style.left=px+'%'; f.style.top=py+'%'; f.getAnimations().forEach(x=>x.cancel());
    a.animate([{translate:'0 0'},{translate:'0 -2cqh'},{translate:'0 0'},{translate:'0 -1cqh'},{translate:'0 0'}],{duration:650,easing:'ease-out'});
    const ht=document.createElement('span'); ht.className='gh-heart'; ht.style.left=px+'%'; ht.style.top=(py-6)+'%'; ht.innerHTML=(typeof ICON!=='undefined'&&ICON.heart)||'♥'; ill.appendChild(ht); ghTimer(ill,1400,()=>ht.remove()) });
  ghStatus(ill,['엄마에게 콩을 나누었어요.','할아버지에게 콩을 나누었어요.','아이에게 콩을 나누었어요.'][id]);
  if(set.length===3) ghTimer(ill,1300,()=>{applyChoice('ghShare','yes',null,0);ghStatus(ill,'나눌수록 풍성해지는 마을이 되었어요.')});
};
/* ---- climbing / descending: a small pull-up on every step ---- */
new MutationObserver(ms=>{ ms.forEach(m=>{ const el=m.target; if(!el.classList||!(el.classList.contains('k5jack')||el.classList.contains('k11jack'))) return;
  const up=el.classList.contains('k5jack'); el.animate([{translate:'0 0'},{translate:`0 ${up?-2.2:1.6}cqh`},{translate:'0 0'}],{duration:340,easing:'ease-out',composite:'add'}) }) })
  .observe(document.body,{subtree:true,attributes:true,attributeFilter:['data-f']});

/* ===== jack-polish-js3 ===== */
(function(){ const r0=render; render=function(i){ const el=r0(i); const p=pagesFor(state.story)[i]; if(p&&p.need&&state.choice[p.need]){ const il=el.querySelector('.ill'); if(il) il.classList.add('was-picked') } return el } })();

/* ===== hg-polish-4 ===== */
IMG.fn4dawn='img/b148448674e3.webp';   /* 같은 그림을 아침 색으로 다시 칠한 배경 */
(function(){
  /* 요정은 살짝 물결치듯 날아가고, 빛은 요정이 머물렀던 자리(요정 발밑)에 하나씩 남아요 */
  const W=[[77,35],[80.5,28.5],[84,30],[87.5,23.5],[90.5,24],[93,25]];
  const PTS=W.slice(0,5);
  const hov=k=>W[Math.min(k,W.length-1)];
  book.addEventListener('click',e=>{
    const a=e.target.closest&&e.target.closest('[data-act="fnfly2"]'); if(!a) return;
    e.stopPropagation(); e.preventDefault();
    const ill=a.closest('.ill'); if(!ill||state.choice.follow||ill._fly) return;
    const k=ill._fk||0, fy=ill.querySelector('.fnfairy2'), dot=ill.querySelector(`.fndot[data-k="${k}"]`);
    ill._fly=true; fy.classList.remove('cue');
    const [x1,y1]=hov(k+1); fy.classList.toggle('flipx',false);
    fy.style.left=x1+'%'; fy.style.top=y1+'%';
    try{ miniDing(.1) }catch(err){}
    const r=ill.getBoundingClientRect(); let n=0;
    const iv=setInterval(()=>{ if(!ill.isConnected||n++>16){ clearInterval(iv); return }
      const b=fy.getBoundingClientRect(); const sp=document.createElement('span'); sp.className='fntrail';
      sp.style.left=((b.left+b.width*.35-r.left)/r.width*100)+'%'; sp.style.top=((b.top+b.height*.62-r.top)/r.height*100)+'%'; ill.appendChild(sp); setTimeout(()=>sp.remove(),900) },55);
    setTimeout(()=>{ if(dot){ dot.classList.add('on'); dot.animate([{scale:'.2',opacity:0},{scale:'1.3',opacity:1,offset:.6},{scale:'1',opacity:1}],{duration:500,easing:'ease-out'}) } },140);
    const g=ill.querySelector('.fngrp'); if(g){ g.style.setProperty('--g',k+1); g.classList.add('walking'); clearTimeout(g._t); g._t=setTimeout(()=>g.classList.remove('walking'),1100) }
    setTimeout(()=>{ ill._fly=false; ill._fk=k+1; if(k+1>=PTS.length){ fy.classList.add('done'); applyChoice('follow','yes',null,500) } else fy.classList.add('cue') },950);
  },true);
  new MutationObserver(()=>{ const fy=book.querySelector(':scope > .spread .fnfairy2:not(.done):not(.cue)'); if(fy&&!fy.closest('.ill')._fk) fy.classList.add('cue') }).observe(book,{childList:true});
})();

/* ===== 기본 ===== */
IMG.cwBg="img/998ab09803a1.webp";
IMG.cwBird="img/b24fece9bc8d.webp";
IMG.cwRide="img/32315afb3387.webp";
IMG.cwFlower="img/c35e70fc03ce.webp";
/* Cloud path: a fourth Jack ending. Existing characters remain canonical. */
const CW_KEYS=['cwBridge','cwSeeds','cwRide','cwPlant'];
const CW_POINTS=[[37,67],[48,61],[59,56]];
function cwStatus(ill,t){const s=ill.querySelector('.cw-status');if(s)s.textContent=t;}
function cwImg(src,cls,style=''){return `<img class="${cls}" src="${src}" style="${style}" alt="" draggable="false">`;}
function cwJack(key='jack_base_stand',style='left:15%;bottom:10%;height:43%'){return cwImg(NIMG[key],'cw-jack',style);}
function cwBird(style='',extra=''){return `<span class="cw-bird ${extra}" style="${style}">${cwImg(IMG.cwBird,'')}</span>`;}
function cwCloud(){return cwImg(IMG.puff1,'');}
function cwHint(t){return `<p class="cw-status" role="status" aria-live="polite">${t}</p>`;}
function cwBridgeFx(){const C=state.choice,filled=C.cwFilled||[],used=C.cwUsed||[],ready=!!C.cwBridge;return `<div class="cw-layer cw-bridge${ready?' complete arrived':''}">`+
 cwJack('jack_base_stand','left:10.5%;bottom:10%;height:43%')+`<span class="nc4 cw-walk" style="left:10.5%;bottom:10%;height:43%;aspect-ratio:.911;--d:.56s">${['jack_walk_walk_1','jack_walk_walk_2','jack_walk_walk_3','jack_walk_walk_2'].map(k=>`<img src="${NIMG[k]}" alt="">`).join('')}</span>`+cwJack('jack_base_stand','left:47%;bottom:10%;height:43%').replace('class="cw-jack"','class="cw-jack cw-jack2"')+cwBird('left:64%;top:30%;width:26%')+
 CW_POINTS.map(([x,y],i)=>`<button class="cw-slot${filled.includes(i)?' filled':''}" style="left:${x}%;top:${y}%" data-act="cw-slot" data-slot="${i}" aria-label="구름길 빈자리 ${i+1}" ${filled.includes(i)?'disabled':''}>${cwCloud()}</button>`).join('')+
 [0,1,2].map(i=>`<button class="cw-piece${used.includes(i)?' used':''}" style="left:${25+i*16}%;top:83%" data-act="cw-piece" data-piece="${i}" aria-pressed="false" aria-label="구름 조각 ${i+1}, 끌거나 선택한 뒤 빈자리 누르기">${cwCloud()}</button>`).join('')+
 cwHint(ready?'구름길이 이어졌어요. 구름새를 따라가 볼까요?':'구름 조각을 끌어 빈자리에 놓아 주세요. 눌러서 선택한 뒤 빈자리를 눌러도 돼요.')+'</div>';}
function cwSeedFx(){const found=state.choice.cwFound||[];return `<div class="cw-layer">`+cwJack('jack_base_talk','left:47%;bottom:10%;height:43%')+cwBird('left:64%;top:30%;width:26%')+
 [0,1,2].map(i=>`<button class="cw-seed${found.includes(i)?' freed':''}" style="left:${22+i*9}%;top:${34+(i%2)*10}%" data-act="cw-seed" data-seed="${i}" aria-label="바람에 걸린 씨앗 ${i+1} 풀어주기" ${found.includes(i)?'disabled':''}><span class="cw-wind"></span>${cwImg(IMG.jbean,'')}</button>`).join('')+cwHint(state.choice.cwSeeds?'씨앗 세 알을 구했어요. 구름새가 집까지 태워 주겠대요!':'빙글빙글 도는 씨앗 세 알을 눌러 바람에서 풀어 주세요.')+'</div>';}
function cwRideFx(){const done=!!state.choice.cwRide;return `<div class="cw-layer cw-sky${done?' flying':''}">`+cwImg(IMG.k11bg,'cw-flight-sky')+`<button class="cw-flight" data-act="cw-fly" aria-label="구름새를 타고 집으로 날아가기">${cwImg(IMG.cwRide,'cw-rider')}</button>`+
 cwHint(done?'잭은 씨앗을 꼭 쥐고, 구름새와 함께 집으로 내려갔어요.':'구름새를 누르면 잭이 집으로 날아가요.')+'</div>';}
/* 꽃 위로 작은 비구름이 모이고, 비스듬한 빗줄기가 땅에 닿아 작게 튀어요 */
function cwRainHTML(){let r=7;const rnd=()=>{r=(r*16807)%2147483647;return r/2147483647};
  const drops=Array.from({length:38},()=>{const x=30+rnd()*20,l=3+rnd()*3,d=.5+rnd()*.3,dl=rnd()*1.2,o=.55+rnd()*.35;return `<i style="left:${x.toFixed(1)}%;--l:${l.toFixed(1)}cqh;--d:${d.toFixed(2)}s;--dl:${dl.toFixed(2)}s;--o:${o.toFixed(2)}"></i>`}).join('');
  const splash=Array.from({length:7},()=>{const x=31+rnd()*17,y=86+rnd()*7,dl=rnd()*1.4;return `<b style="left:${x.toFixed(1)}%;top:${y.toFixed(1)}%;--dl:${dl.toFixed(2)}s"></b>`}).join('');
  return `<div class="cw-rain2" aria-hidden="true"><img class="cw-rcloud a" src="${IMG.puff1}" alt=""><img class="cw-rcloud b" src="${IMG.puff2}" alt=""><span class="cw-drops">${drops}</span>${splash}</div>`}
function cwPlantFx(){const done=!!state.choice.cwPlant;return `<div class="cw-layer cw-garden${done?' watered':''}">`+cwJack('jack_garden_happy','left:50%;bottom:7%;height:42%')+cwImg(NIMG.mother_happy,'cw-mother','left:67%;bottom:7%;height:48%')+
 `<button class="cw-plant" data-act="cw-plant" aria-label="구름새에게 받은 씨앗 심기" ${done?'disabled':''}>${cwImg(done?IMG.cwFlower:IMG.jbean,'')}</button>`+
 (done?cwRainHTML():'')+
 cwHint(done?'구름꽃이 비를 불러와 밭을 촉촉하게 적셨어요.':'밭 위의 씨앗을 눌러 심어 주세요.')+'</div>';}
function cwPages(){return [
 {kind:'scene',img:'cwBg',ar:2,visualPage:201,cwScene:'bridge',need:'cwBridge',tx:[4,4,40],text:()=> '성 옆에서 작은 울음소리가 들렸어요. 구름새 앞의 길이 군데군데 끊겨 있었어요. “둥지로 돌아갈 수가 없어.” 잭은 흩어진 구름을 모아 길을 이어 주기로 했어요.'+(state.choice.cwBridge?' <span class="res">“고마워! 저 너머에 바람에 갇힌 씨앗들도 있어.”</span>':''),fx:cwBridgeFx},
 {kind:'scene',img:'cwBg',ar:2,visualPage:202,cwScene:'seeds',need:'cwSeeds',tx:[4,4,40],text:()=> '구름길을 건넌 잭은 빙글빙글 도는 씨앗들을 발견했어요. 구름새가 말했어요. “내가 둥지로 가져가던 구름꽃 씨앗이야. 바람 때문에 빠져나오지 못하고 있어.” 잭은 씨앗을 하나씩 꺼냈어요.'+(state.choice.cwSeeds?' <span class="res">구름새는 고마움의 표시로 씨앗 세 알을 잭에게 선물했어요.</span>':''),fx:cwSeedFx},
 {kind:'scene',ar:2,visualPage:203,cwScene:'flight',need:'cwRide',tx:[4,4,40],text:()=> '“이제 내가 도와줄게. 등에 올라타!” 잭은 구름새의 등에 조심스럽게 앉았어요. 구름새가 날개를 펴자, 구름 위 성과 콩나무가 천천히 멀어졌어요.'+(state.choice.cwRide?' <span class="res">지붕들 사이로 익숙한 잭의 집이 보였어요.</span>':''),fx:cwRideFx},
 {kind:'scene',img:'k2bgc',ar:2,visualPage:204,cwScene:'garden',need:'cwPlant',tx:[4,4,40],text:()=> '집에 돌아온 잭은 엄마와 함께 구름꽃 씨앗을 심었어요. 싹이 자라자 그 위로 작은 비구름이 모여들었어요. 구름꽃은 비가 부족한 날마다 밭을 촉촉하게 적셔 주었어요.'+(state.choice.cwPlant?' <span class="res">잭과 마을 사람들은 풍성한 수확을 나누었고, 구름새는 종종 새 소식을 전하러 찾아왔어요.</span>':''),fx:cwPlantFx},
 {kind:'fin',visualPage:205,cwScene:'end'}];}
const cwPreviousPages=pageJack;
pageJack=function(){const old=cwPreviousPages();const castle={...old[5],need:'cwPath',cwScene:'fork',text:()=> '콩나무 꼭대기에 오른 잭 앞에 커다란 성이 나타났어요. 성문에서는 고소한 냄새가, 옆 구름길에서는 새의 울음소리가 들려왔어요. 잭은 어디로 가 볼까요?'+(state.choice.cwPath==='cloud'?' <span class="res">잭은 울음소리가 들리는 구름길로 향했어요.</span>':state.choice.cwPath?' <span class="res">잭은 성문을 두드렸어요.</span>':''),fx:()=>{
 const html=old[5].fx().replace('data-act="k6door"','data-act="cw-path" data-path="castle"');
 return html+`<button class="cw-cloud-choice" data-act="cw-path" data-path="cloud" aria-label="성 옆 구름길로 가기">${cwImg(IMG.cwBird,'')}</button>`;
 }};
 if(state.choice.cwPath==='cloud')return [...old.slice(0,5),castle,...cwPages()];
 return [...old.slice(0,5),castle,...old.slice(6)];};
const cwOldRender=render;
render=function(i){const el=cwOldRender(i);if(state.story==='jack'){const p=pagesFor('jack')[i];if(p.cwScene)el.dataset.cwScene=p.cwScene;if(p.cwScene==='end'){
 const sub=el.querySelector('.crsub');if(sub)sub.textContent='구름새와 비를 부르는 씨앗';const pic=el.querySelector('.finpic');if(pic)pic.style.backgroundImage=`url(${IMG.k2bg})`;
 }}return el;};
const cwOldForget=forgetAfter;
forgetAfter=function(to){cwOldForget(to);if(state.story!=='jack')return;const pages=pagesFor('jack');if(to<pages.findIndex(p=>p.need==='cwBridge')){delete state.choice.cwFilled;delete state.choice.cwUsed;}if(to<pages.findIndex(p=>p.need==='cwSeeds'))delete state.choice.cwFound;if(to<5){delete state.choice.cwPath;delete state.choice.cwFilled;delete state.choice.cwUsed;delete state.choice.cwFound;CW_KEYS.forEach(k=>delete state.choice[k]);}};
function cwRefresh(){const old=book.querySelector(':scope > .spread');if(old)old.replaceWith(render(state.page));pageShown();dots();}
function cwDrop(ill,piece,slot){if(!piece||!slot||slot.disabled||piece.classList.contains('used'))return;const id=+piece.dataset.piece,idx=+slot.dataset.slot;const filled=state.choice.cwFilled||(state.choice.cwFilled=[]);if(filled.includes(idx))return; // Any cloud fits any empty gap; piece usage is tracked separately in DOM.
 filled.push(idx);(state.choice.cwUsed||(state.choice.cwUsed=[])).push(id);piece.classList.add('used');piece.classList.remove('selected');slot.classList.add('filled');slot.disabled=true;ill.querySelectorAll('.cw-piece').forEach(b=>b.setAttribute('aria-pressed','false'));cwStatus(ill,`구름 조각 ${filled.length}/3개를 이었어요.`);
 if(filled.length===3){ill.querySelector('.cw-bridge').classList.add('complete');setTimeout(()=>{const b=ill.querySelector('.cw-bridge');if(b)b.classList.add('arrived')},2000);applyChoice('cwBridge','yes',null,0);cwStatus(ill,'구름길이 이어졌어요. 다음 장에서 구름새를 따라가 보세요.');}}
Object.assign(JACT,{
 'cw-path'(a,ill){if(state.busy||ill._cwRouting)return;ill._cwRouting=true;for(const k of ['jrPath','loot','door','hide','egg','escape','chase','descend','chop','ghEnter','ghWater','ghBloom','ghGift','ghShare','ghPods','ghHarvest','ghSeeds','ghShared','cwFilled','cwUsed','cwFound',...CW_KEYS])delete state.choice[k];applyChoice('cwPath',a.dataset.path,null,0);if(a.dataset.path==='castle'){state.choice.door='yes';a.classList.add('open');}dots();setTimeout(()=>{if(ill.isConnected&&!state.busy)go(state.page+1)},850);},
 'cw-piece'(a,ill){if(a._cwSuppress||a.classList.contains('used'))return;const on=!a.classList.contains('selected');ill.querySelectorAll('.cw-piece').forEach(x=>{x.classList.remove('selected');x.setAttribute('aria-pressed','false')});a.classList.toggle('selected',on);a.setAttribute('aria-pressed',String(on));cwStatus(ill,on?'구름 조각을 놓을 빈자리를 눌러 주세요.':'구름 조각을 골라 주세요.');},
 'cw-slot'(a,ill){const selected=ill.querySelector('.cw-piece.selected');if(selected)cwDrop(ill,selected,a);else cwStatus(ill,'아래의 구름 조각을 먼저 골라 주세요.');},
 'cw-seed'(a,ill){if(a.disabled)return;const found=state.choice.cwFound||(state.choice.cwFound=[]);if(found.includes(+a.dataset.seed))return;found.push(+a.dataset.seed);a.disabled=true;a.classList.add('freed');cwStatus(ill,`씨앗 ${found.length}/3알을 구했어요.`);if(found.length===3){applyChoice('cwSeeds','yes',null,0);cwStatus(ill,'씨앗을 모두 구했어요. 구름새가 집까지 태워 준대요!');}},
 'cw-fly'(a,ill){if(state.choice.cwRide||a.disabled)return;a.disabled=true;ill.querySelector('.cw-sky').classList.add('flying');cwStatus(ill,'구름새와 함께 집으로 날아가는 중이에요.');setTimeout(()=>{if(!ill.isConnected)return;applyChoice('cwRide','yes',null,0);cwStatus(ill,'집이 보여요! 다음 장으로 가 보세요.');},reduced?0:2600);},
 'cw-plant'(a,ill){if(state.choice.cwPlant)return;applyChoice('cwPlant','yes',null,0);cwRefresh();}
});
let cwDrag=null;
document.addEventListener('pointerdown',e=>{const a=e.target.closest('.cw-piece:not(.used)');if(!a)return;const ill=a.closest('.ill');cwDrag={a,ill,x:e.clientX,y:e.clientY,moved:false};a.setPointerCapture(e.pointerId);e.preventDefault();});
document.addEventListener('pointermove',e=>{if(!cwDrag)return;const d=cwDrag,dx=e.clientX-d.x,dy=e.clientY-d.y;if(Math.hypot(dx,dy)>6)d.moved=true;if(d.moved){d.a.classList.add('dragging');d.a.style.transform=`translate(${dx}px,${dy}px)`;} });
document.addEventListener('pointerup',e=>{if(!cwDrag)return;const d=cwDrag;cwDrag=null;d.a.classList.remove('dragging');d.a.style.transform='';if(d.moved){d.a._cwSuppress=true;setTimeout(()=>d.a._cwSuppress=false,400);const slot=[...d.ill.querySelectorAll('.cw-slot:not(:disabled)')].find(x=>{const r=x.getBoundingClientRect();return e.clientX>=r.left-12&&e.clientX<=r.right+12&&e.clientY>=r.top-12&&e.clientY<=r.bottom+12});if(slot)cwDrop(d.ill,d.a,slot);else cwStatus(d.ill,'점선으로 표시된 빈자리에 놓아 주세요.');}});
document.addEventListener('pointercancel',()=>{if(cwDrag){cwDrag.a.style.transform='';cwDrag.a.classList.remove('dragging');cwDrag=null;}});

/* ===== 기본 ===== */


/* ===== 기본 ===== */
IMG.pgWolf="img/5d6ca6248092.webp";
IMG.pgMeadow="img/01ec17128dba.webp";
IMG.pgWoodHouse="img/ef0e00669995.webp";
IMG.pgBrickHouse="img/04a79602567d.webp";
IMG.pgWoodRubble="img/f9dad8f911e3.webp";
IMG.pgStrawHouse="img/968b9dcc921a.webp";
IMG.pgInterior="img/a50eeb9c546a.webp";
IMG.pgStrawRubble="img/straw_rubble2.webp";
IMG.pgDeparture="img/0dbd21c9c272.webp";
IMG.pgWoodGrove="img/049f3b92f696.webp";
IMG.pgBrickYard="img/ea6b09b46999.webp";
IMG.pgHearth="img/d1531dc8ad25.webp";
IMG.pgPot="img/879146a6907b.webp";
IMG.pgWolfRest="img/5a107c60de93.webp";
IMG.pgSoupTable="img/93e4163f7a77.webp";
IMG.pgStrawUnfinished="img/f9984848f459.webp";
IMG.pgStrawBundle="img/19c6605dcc2c.webp";
IMG.pgPigNeutral1="img/c47ec9c0948b.webp";
IMG.pgPigNeutral2="img/f705944636ba.webp";
IMG.pgPigNeutral3="img/6cfd26b97c7c.webp";

/* ===== 기본 ===== */
const PG_DOORS=[[59.1,53.1,12.5,22.5],[66.7,54.8,14.7,29.6],[69,53.2,13,30]];
/* Three Little Pigs: one complete original-story route. */
const PG_NAMES=['첫째','둘째','셋째'];
const PG_LABELS=['짚','나무','벽돌'];
function pgPig(i,style='',cls=''){const c=CHARS['pig'+(i+1)];const parts=c.parts;style=style.replace(/width:([\d.]+)%/g,(_,w)=>'width:'+(+w*c.w/CHARS.pig1.w)+'%');return `<span class="pg-pig ${cls}" style="${style}" role="img" aria-label="${PG_NAMES[i]} 아기돼지"><img class="pg-body" src="${c.body}" alt="" draggable="false">${parts.map(p=>`<img class="pg-part" src="${p.src}" alt="" draggable="false" style="left:${p.x}%;top:${p.y}%;width:${p.w}%;transform-origin:${p.ox}% ${p.oy}%">`).join('')}</span>`;}
function pgHouse(i,style='',cls=''){return `<img class="pg-house ${cls}" src="${IMG[['pgStrawHouse','pgWoodHouse','pgBrickHouse'][i]]}" alt="${PG_LABELS[i]}집" draggable="false" style="${style}">`;}
function pgWolf(style='',cls=''){return `<img class="pg-wolf ${cls}" src="${IMG.pgWolf}" style="${style}" alt="늑대" draggable="false">`;}
/* Objects are touched where they belong in the story. No separate task boards. */
const PG_HOUSES=['pgStrawHouse','pgWoodHouse','pgBrickHouse'];
function pgDoorSpace(i,open){const [x,y,w,h]=PG_DOORS[i];return `<span class="pg-door-space ${open?'open':''}" style="left:${x}%;top:${y}%;width:${w}%;height:${h}%;--leaf:${cssUrl(IMG[PG_HOUSES[i]])};--bs:${10000/w}% ${10000/h}%;--bp:${x/(100-w)*100}% ${y/(100-h)*100}%"><span class="pg-door-leaf">${[1,2,3,4,5,6].map(z=>`<i class="pg-dth" style="--z:${z}"></i>`).join('')}</span></span>`;}
function pgHome(i,style='',cls='',open=false){const [x,y,w,h]=PG_DOORS[i];return `<span class="pg-home ${cls}" data-home="${i}" style="${style};--reveal:${['#c9a24f','#c08f58','#c76a50'][i]}">${pgHouse(i)}<span class="pg-door-space ${open?'open':''}" style="left:${x}%;top:${y}%;width:${w}%;height:${h}%;--leaf:${cssUrl(IMG[PG_HOUSES[i]])};--bs:${10000/w}% ${10000/h}%;--bp:${x/(100-w)*100}% ${y/(100-h)*100}%"><span class="pg-door-leaf">${[1,2,3,4,5,6].map(z=>`<i class="pg-dth" style="--z:${z}"></i>`).join('')}</span></span></span>`;}
function pgHint(t){return `<span class="pg-whisper" role="status" aria-live="polite">${t}</span>`;}
function pgDoors(i,style='',action='pg-enter'){return `<button class="pg-door-hit" data-act="${action}" data-home="${i}" style="${style}" aria-label="${PG_LABELS[i]}집 문 열기"></button>`;}
/* ===== 아기돼지 삼형제: 선택에 따라 이야기가 달라지는 루트 ===== */
function pgPicks(key,opts,style){return `<span class="pg-picks" style="${style}">${opts.map(([v,l])=>`<button class="pg-pick" data-act="pg-pick" data-key="${key}" data-v="${v}">${l}</button>`).join('')}</span>`;}
function pgHs(act,style,label,extra=''){return `<button class="hs pg-hs" data-act="${act}" ${extra} style="${style}" aria-label="${label}"></button>`;}
function pgShout(t,style){return `<span class="pg-shout" style="${style}">${t}</span>`;}
function pgOpening(){return `<div class="pg-scene pg-opening">${[0,1,2].map(i=>pgPig(i,`left:${36+i*14}%;bottom:9%;width:11.5%;--delay:${i*.18}s`,'pg-outgoing')).join('')}</div>`;}
/* 1. 첫째: 다 지은 짚집, 문을 눌러 들어가기 */
function pgBuild(){const done=!!state.choice.pgBuild;return `<div class="pg-scene pg-at-home pg-roof-building${done?' entered built':''}"><span class="pg-home pg-build-home" data-home="0" style="left:47%;bottom:-7%;width:49%">${pgHouse(0)}${[0,1].map(n=>`<img class="pg-roof-gap pg-gap-${n}${done?' filled':''}" src="${IMG.pgStrawUnfinished}" alt="" aria-hidden="true"><button class="pg-roof-place pg-place-${n}" data-act="pg-roof-place" data-bay="${n}" aria-label="지붕 빈자리 ${n+1}에 짚단 얹기" ${done?'disabled':''}></button>`).join('')}${pgDoorSpace(0,done)}</span>${pgPig(0,'left:29%;bottom:9%;width:14%;--walk:48cqw','pg-going-in')}${[0,1].map(n=>`<button class="pg-straw-bundle${done?' placed':''}" data-act="pg-pick-bundle" data-bundle="${n}" aria-label="짚단 ${n+1} 집기" aria-pressed="false" style="left:${43+n*12}%;bottom:${3+n*2}%" ${done?'disabled':''}><img src="${IMG.pgStrawBundle}" alt="" draggable="false"></button>`).join('')}${done?'':pgHint('짚단 두 개를 지붕의 빈 곳에 끌어 얹어 주세요.')}</div>`;}

/* 늑대를 누르면 바람이 불어요 (i=0 짚집, i=1 나무집). solo: 둘째 혼자 */
function pgEscape(i,solo){const key=i===0?'pgEscapeStraw':'pgEscapeWood',done=!!state.choice[key];
 const group=i===0?pgPig(0,'position:relative;width:100%'):(solo?pgPig(1,'position:relative;width:100%'):pgPig(0,'position:relative;width:100%')+pgPig(1,'left:82%;bottom:0%;width:100%'));
 const label=i===0?'첫째':(solo?'둘째':'두 형제');
 return `<div class="pg-scene pg-escape pg-solo${done?' blown escaped':''}" data-escape="${i}"><span class="pg-broken-home pg-lone">${pgHome(i,'width:100%;position:relative')}</span>${i===0?`<span class="pgc" aria-hidden="true"><img class="pgc-wall" src="${IMG.pgStrawHouse}" alt=""><img class="pgc-roof" src="${IMG.pgStrawHouse}" alt=""><i></i><i></i><i></i><i></i><i></i><i></i></span>`:''}<img class="pg-rubble-art pg-lone-rubble" src="${IMG[i===0?'pgStrawRubble':'pgWoodRubble']}" alt="무너진 ${PG_LABELS[i]}집"><span class="pg-wind" aria-hidden="true">${Array.from({length:6},(_,n)=>`<i style="--n:${n}"></i>`).join('')}${Array.from({length:7},(_,n)=>`<b class="pg-bit" style="--n:${n}"></b>`).join('')}</span><button class="pg-wolf-blow" data-act="pg-blow" aria-label="늑대를 눌러 바람 불기">${pgWolf('position:relative;height:auto;width:100%','pg-blowing-wolf')}${done?'':'<span class="hs pg-cue" style="left:80%;top:26%"></span>'}</button><button class="pg-flee-group" data-act="pg-escape" data-from="${i}" aria-label="${label}를 오른쪽으로 달리게 하기">${group}</button>${done?'':pgHint(i===1?'늑대를 눌러 바람을 불어 보세요. 이번엔 한 번으로는 안 무너져요.':'늑대를 눌러 바람을 불어 보세요.')}</div>`;}
/* 3. 둘째: 형을 숨길 곳 고르기 (문 / 길) */
function pgHide(){const v=state.choice.pgHide,done=!!v;return `<div class="pg-scene pg-at-home pg-hide${done?' picked':''}${done&&v==='inside'?' entered':''}" ${done?`data-pick="${v}"`:''}>${pgHome(1,'left:46%;bottom:13%;width:47%','pg-focus-home',done&&v==='inside')}${pgPig(1,'left:40%;bottom:8%;width:12%;--walk:40cqw','pg-going-in pg-p1')}${pgPig(0,'left:22%;bottom:8%;width:13%;--walk:58cqw','pg-going-in pg-p0 pg-arriving')}${done?'':pgHs('pg-pick','left:77.5%;top:63%;width:7%;height:22%','집 안으로 숨기기','data-key="pgHide" data-v="inside"')+pgHs('pg-pick','left:88%;top:70%;width:8%;height:21%','뒷길로 보내기','data-key="pgHide" data-v="back"')}</div>`;}
function pgBrickHome(){const done=!!state.choice.pgBrickDoor;return `<div class="pg-scene pg-brick${done?' secured':''}">${pgHome(2,'left:45%;bottom:10%;width:49%','pg-focus-home',!done)}${[0,1,2].map(i=>pgPig(i,`left:${24+i*12}%;bottom:8%;width:11%;--walk:${56-i*12}cqw`,'pg-going-in')).join('')}${pgWolf('left:2%;bottom:15%;height:32%','pg-distant-wolf')}<button class="pg-close-door" data-act="pg-close" aria-label="삼형제가 들어간 뒤 벽돌집 문 닫기"></button>${done?'':pgHint('문을 눌러 형제들을 안으로 들여보내 주세요.')}</div>`;}
function pgBolt(){const done=!!state.choice.pgBolt;return `<div class="pg-scene pg-interior${done?' bolted':''}"><span class="pg-inside-pigs">${[0,1,2].map(i=>pgNeutral(i,`left:${i*29}%;bottom:0;width:28%`)).join('')}</span><span class="pg-bolt-brackets" aria-hidden="true"><i></i><i></i></span><button class="pg-bolt" data-act="pg-bolt" aria-label="빗장을 오른쪽으로 밀어 문 잠그기"><span></span></button>${done?'':pgHint('문 안쪽의 나무 빗장을 오른쪽으로 밀어 주세요.')}</div>`;}
function pgBrickWind(){return `<div class="pg-scene pg-escape pg-strong-house pg-solo${state.choice.pgWord==='wolf'?' pgw-wolf':''}">${pgHome(2,'left:45%;bottom:10%;width:49%','pg-focus-home')}${state.choice.pgWord==='home'?'<span class="pgw-sign pgw-sign-home" style="animation:none">튼튼한</span>':''}<span class="pg-wind" aria-hidden="true">${Array.from({length:6},(_,n)=>`<i style="--n:${n}"></i>`).join('')}</span><button class="pg-wolf-blow pg-wolf-big" data-act="pg-blow" aria-label="늑대를 눌러 바람 불기">${pgWolf('position:relative;height:auto;width:100%','pg-blowing-wolf')}${state.choice.pgWord==='wolf'?'<span class="pgw-sign pgw-sign-wolf" style="animation:none">튼튼한</span>':''}<span class="hs pg-cue" style="left:80%;top:26%"></span></button><button class="pg-knock" data-act="pg-peek" aria-label="튼튼한 벽돌집 창문 살펴보기"></button><span class="pg-window-peek">${pgPig(2,'position:relative;width:100%')}</span>${pgHint('늑대를 눌러 바람을 불어 보세요.')}</div>`;}
/* 8. 굴뚝에서 달그락: 벽난로의 물솥 / 굴뚝 구멍 중 고르기 (집 안) */
function pgRoof(){const v=state.choice.pgStop,done=!!v;return `<div class="pg-scene pg-interior pg-stop${done?' picked':''}" ${done?`data-pick="${v}"`:''}><span class="pg-hearth-pigs">${[0,1,2].map(i=>pgNeutral(i,`left:${i*29}%;bottom:0;width:28%`)).join('')}</span><button class="pg-real-pot" data-act="pg-pick" data-key="pgStop" data-v="pot" aria-label="벽난로의 물솥을 데워 김으로 막기" ${done?'disabled':''}><img src="${IMG.pgPot}" alt="물이 든 솥"><span class="pg-steam"><i></i><i></i><i></i></span></button><span class="pg-glow" aria-hidden="true"></span><span class="pg-fire-back" aria-hidden="true">${[[7,15,1.5,.46],[17,13,1.25,.58],[36,12,1,.52],[60,12,1,.5],[80,13,1.3,.61],[91,15,1.55,.44]].map(([x,w,k,t])=>`<i class="pg-flame" style="left:${x}%;--w:${w}%;--k:${k};--t:${t}s"></i>`).join('')}</span><span class="pg-flue" aria-hidden="true"><span class="pg-vapor">${[0,1,2,3,4,5].map(n=>`<i style="--n:${n};--x:${[54,72,63,84,58,78][n]}%;--dx:${[-2,1.5,-1,2.5,.5,-1.5][n]}cqw"></i>`).join('')}</span></span><span class="pg-fire-front" aria-hidden="true"><b class="pg-log l1"></b><b class="pg-log l2"></b>${[[26,13,.42],[50,16,.5],[73,12,.38]].map(([x,w,t])=>`<i class="pg-flame" style="left:${x}%;--w:${w}%;--k:1.2;--t:${t}s"></i>`).join('')}</span><button class="pg-damper" data-act="pg-pick" data-key="pgStop" data-v="cap" aria-label="굴뚝 안쪽 덮개 닫기" ${done?'disabled':''}><span>${[1,2,3,4,5,6,7,8,9].map(z=>`<i class="pg-lid-th" style="--z:${z}"></i>`).join('')}</span></button>${done?'':pgHint('벽난로의 물솥과 굴뚝 덮개를 살펴보세요.')}</div>`;}
/* 9. 풀 죽은 늑대: 문을 열지 / 창문을 닫을지 고르기 */
function pgAfter(){const v=state.choice.pgEnd,done=!!v;return `<div class="pg-scene pg-after${done?' picked':''}" ${done?`data-pick="${v}"`:''}>${pgHome(2,'left:45%;bottom:10%;width:49%','pg-focus-home',done&&v==='soup')}<span class="pg-window-peek show">${pgNeutral(2,'position:relative;width:100%')}</span>${pgRestWolf('left:8%;bottom:10%;height:31%','pg-sad-wolf')}${pgSoupTable('left:40%;bottom:0%;width:20%','pg-offer-table')}${[0,1,2].map(i=>pgNeutral(i,`left:${61+i*9}%;bottom:7%;width:10%`,'pg-out-pig')).join('')}${done?'':pgHs('pg-pick','left:79%;top:61%;width:7%;height:24%','문 열어 주기','data-key="pgEnd" data-v="soup"')+pgHs('pg-pick','left:58%;top:62%;width:8%;height:15%','창문 닫기','data-key="pgEnd" data-v="lock"')}</div>`;}
function pgEnding(){const soup=state.choice.pgEnd==='soup';return `<div class="pg-scene pg-ending${soup?' with-wolf':''}">${pgHome(2,'left:52%;bottom:15%;width:39%')}${soup?pgRestWolf('left:22%;bottom:9%;height:31%','pg-friend-wolf')+pgSoupTable('left:40%;bottom:0%;width:20%'):''}${[0,1,2].map(i=>`<button class="pg-end-pig" data-act="pg-cheer" style="left:${soup?63+i*10.5:14+i*14}%;bottom:8%;width:${soup?11:12}%" aria-label="${PG_NAMES[i]}와 이야기하기">${pgNeutral(i,'position:relative;width:100%')}</button>`).join('')}</div>`;}
function pagePigs(){const C=state.choice,inside=C.pgHide==='inside';return [
 {kind:'scene',img:'pgDeparture',ar:2,tx:[49,3,43],text:'엄마의 농가 마당에 아기돼지 삼형제가 모였어요. 오늘은 각자의 집을 지으러 떠나는 날이에요. “무슨 일이 생기면 서로 도와주자!” 삼형제는 열린 대문을 지나 들판과 숲가, 과수원으로 향했어요.',fx:pgOpening},
 {kind:'scene',img:'pgMeadow',ar:2,need:'pgBuild',tx:[5,3,38],text:()=>'첫째는 들판에 짚벽을 세웠어요. 지붕에는 아직 나무 골조가 드러난 곳이 두 군데 남아 있었어요. “이것만 덮으면 쉴 수 있겠다!” 첫째 옆에는 마지막 짚단 두 개가 놓여 있었어요.'+(C.pgBuild?' <span class="res">짚단을 모두 얹자 포근한 지붕이 완성됐어요. 첫째는 뿌듯한 마음으로 집 안에 들어갔어요.</span>':''),fx:pgBuild},
 {kind:'scene',img:'pgMeadow',ar:2,need:'pgEscapeStraw',tx:[5,3,39],text:()=>'첫째가 잠깐 쉬려던 참에, 풀숲에서 늑대가 나타났어요. “문을 열어라!” 첫째는 놀라 문을 꼭 닫았어요. 늑대는 얇은 짚벽을 보고 숨을 크게 들이마셨어요.'+(C.pgEscapeStraw?' <span class="res">후우—! 짚집이 무너졌어요. 첫째는 엄마 집을 떠날 때 했던 약속을 떠올리며 숲가의 둘째에게 달려갔어요.</span>':''),fx:()=>pgEscape(0)},
 {kind:'scene',img:'pgWoodGrove',ar:2,need:'pgHide',tx:[5,3,39],text:()=>'숲가의 둘째는 나무집을 막 완성한 참이었어요. 그때 첫째가 헐레벌떡 달려왔어요. “늑대가 쫓아와!” 문 뒤에는 숨을 곳이 있었고, 집 옆 샛길은 셋째의 과수원으로 이어져 있었어요.'+(C.pgHide==='inside'?' <span class="res">둘째가 문을 열었어요. “형, 안으로 들어와! 함께 버텨 보자.” 두 형제는 문을 붙잡았어요.</span>':C.pgHide==='back'?' <span class="res">둘째는 샛길을 가리켰어요. “먼저 셋째에게 도움을 청해! 나도 따라갈게.” 첫째는 과수원 쪽으로 달려갔어요.</span>':''),fx:pgHide},
 {kind:'scene',img:'pgWoodGrove',ar:2,need:'pgEscapeWood',tx:[5,3,39],text:()=>inside?'첫째가 숨을 돌리기도 전에 늑대가 나무집 앞에 도착했어요. 늑대가 바람을 불자 창틀과 나무판이 덜컹거렸어요. “여기도 오래 버티지 못하겠어. 셋째에게 가자!”'+(C.pgEscapeWood?' <span class="res">두 번째 입김에 나무판이 흩어졌어요. 두 형제는 언덕길을 따라 과수원으로 달렸어요.</span>':''):'늑대는 첫째를 따라 숲가까지 왔어요. 둘째가 문을 붙잡고 있는 동안, 첫째는 샛길로 언덕을 넘었어요. 나무집이 덜컹거리자 둘째도 빠져나갈 틈을 찾았어요.'+(C.pgEscapeWood?' <span class="res">나무집이 무너지는 순간 둘째는 옆길로 달려 나왔어요. 언덕 위에서는 첫째가 손을 흔들고 있었어요.</span>':''),fx:()=>pgEscape(1,!inside)},
 {kind:'scene',img:'pgBrickYard',ar:2,need:'pgBrickDoor',tx:[5,3,39],text:()=>(inside?'언덕을 오르자 과수원 옆에 셋째의 벽돌집이 보였어요. 두 형제의 목소리를 들은 셋째가 문을 열었어요.':'첫째가 셋째에게 도움을 청하고 있을 때, 둘째도 언덕 위에 도착했어요. 셋째가 서둘러 문을 열었어요.')+' “형들, 어서 들어와! 이번에는 셋이 함께 지키자.”'+(C.pgBrickDoor?' <span class="res">모두 들어온 것을 확인한 셋째가 문을 닫았어요. 뒤따라오던 늑대의 발소리가 가까워졌어요.</span>':''),fx:pgBrickHome},
 {kind:'scene',img:'pgInterior',ar:2,need:'pgBolt',tx:[5,3,38],text:()=>'문을 닫자 늑대가 밖에서 문고리를 덜컥거렸어요. “빗장도 걸어야 해!” 셋째가 문 안쪽의 나무 막대를 가리켰어요. 첫째와 둘째도 곁으로 달려와 힘을 보탰어요.'+(C.pgBolt?' <span class="res">덜컥! 빗장이 걸리자 문이 단단히 잠겼어요. 삼형제는 귀를 기울이며 바깥의 소리를 들었어요.</span>':''),fx:pgBolt},
 {kind:'scene',img:'pgBrickYard',ar:2,need:'pgWord',tx:[5,3,39],text:()=>'늑대는 언덕길에서 숨을 고른 뒤, 셋째의 <span class="pgw-slot'+(C.pgWord&&C.pgWord!=='text'?' gone':'')+'">튼튼한</span> 벽돌집을 향해 있는 힘껏 바람을 불었어요. 후우우—!'+(C.pgWord==='home'?' <span class="res">바람에 날아간 “튼튼한”을 벽돌집에 꼭 붙이자, 집은 더욱 든든해졌어요. “벽돌을 꼼꼼히 쌓길 잘했어!”</span>':C.pgWord==='wolf'?' <span class="res">“튼튼한”이 붙은 늑대의 숨이 한층 거세졌어요! 벽돌집은 버텼지만, 삼형제는 다른 방법을 찾아야 했어요.</span>':C.pgWord==='text'?' <span class="res">나뭇잎만 흔들렸을 뿐, 벽돌집은 꿈쩍도 하지 않았어요.</span>':''),fx:pgBrickWind},
 {kind:'scene',img:'pgHearth',ar:2,need:'pgStop',tx:[5,3,39],text:()=>(C.pgWord==='home'?'“튼튼한” 벽돌집은 아무리 불어도 끄떡없었어요. 벽으로는 들어갈 수 없다는 걸 안 늑대는 꾀를 냈어요. 이번에는 천장에서 쿵쿵 소리가 났어요. 하나뿐인 빈틈, 굴뚝으로 들어오려는 거예요! 벽난로에서 검댕이 톡 떨어졌어요.':C.pgWord==='wolf'?'거센 바람에 창문이 덜컹거렸지만 벽돌집은 버텼어요. 숨이 찬 늑대는 다른 길을 찾았어요. 이번에는 천장에서 쿵쿵 소리가 났어요. 늑대가 지붕에 올라간 거예요! 벽난로에서 검댕이 톡 떨어졌어요.':'잠잠해진 줄 알았는데, 이번에는 천장에서 쿵쿵 소리가 났어요. 늑대가 지붕에 올라간 거예요! 벽난로에서 검댕이 톡 떨어졌어요.')+' 삼형제는 물이 든 솥과 굴뚝 안쪽 덮개를 바라보았어요.'+(C.pgStop==='cap'?' <span class="res">삼형제가 덮개를 밀어 닫았어요. 굴뚝 길이 막히자 늑대는 더 들어오지 못하고 지붕에서 내려갔어요.</span>':C.pgStop==='pot'?' <span class="res">삼형제는 솥에 불을 지펴 물을 펄펄 끓였어요. 굴뚝으로 미끄러져 내려오던 늑대는 그만 끓는 솥에 풍덩! 빠지고 말았어요. 그 뒤로 늑대는 다시는 나타나지 않았어요.</span>':''),fx:pgRoof},
 {kind:'scene',img:'pgBrickYard',ar:2,need:'pgEnd',tx:[5,3,39],text:()=>'마당이 조용해지자 셋째가 창문을 조금 열었어요. 늑대는 숲으로 이어지는 길가에 풀죽어 앉아 있었어요. “배가 고팠어. 그래도 집을 무너뜨린 건 내 잘못이야.” 삼형제는 서로를 바라보았어요.'+(C.pgEnd==='soup'?' <span class="res">“다시는 우리를 위협하지 않고, 망가뜨린 집을 고쳐 준다면 수프를 나눠 줄게.” 늑대는 고개를 끄덕였어요.</span>':C.pgEnd==='lock'?' <span class="res">“오늘은 돌아가 줘. 우리는 아직 무서워.” 삼형제는 창문을 닫았어요. 늑대는 사과하고 숲길로 돌아갔어요.</span>':''),fx:pgAfter},
 {kind:'scene',img:'pgBrickYard',ar:2,tx:[5,3,39],text:()=>C.pgEnd==='soup'?'며칠 뒤, 늑대는 약속대로 짚과 나무를 모아 두 형제의 집을 고쳐 주었어요. 일을 마친 뒤에는 벽돌집 마당에서 따뜻한 수프를 나누었어요. 삼형제는 서로 돕는 새 이웃을 얻게 되었어요.':'늑대가 떠난 뒤 삼형제는 함께 무너진 집들을 고쳤어요. 첫째와 둘째는 셋째에게 튼튼하게 짓는 법을 배웠어요. 각자의 집이 완성될 때까지 세 형제는 벽돌집에서 서로를 돌보며 지냈어요.',fx:pgEnding},
 {kind:'fin'}];}
const pgOriginalPagesFor=pagesFor;
pagesFor=function(id){return id==='pigs'?pagePigs():pgOriginalPagesFor(id);};
const pgOriginalRender=render;
render=function(i){const sp=pgOriginalRender(i);if(state.story==='pigs'){sp.dataset.pgScene=String(i);if(pagePigs()[i].kind==='fin'){const soup=state.choice.pgEnd==='soup';const sub=sp.querySelector('.crsub');if(sub)sub.textContent=soup?'늑대와 친구가 된 벽돌집':'함께 지킨 튼튼한 벽돌집';const pic=sp.querySelector('.finpic');if(pic)pic.style.backgroundImage=`url(${IMG.pgBrickYard})`;const art=sp.querySelector('.finart');if(art)art.insertAdjacentHTML('beforeend',`<div class="pg-fin-art">${pgHome(2,'left:21%;bottom:18%;width:62%')}</div>`);}}return sp;};
const pgOldCover=coverHTML;
coverHTML=function(id){return id!=='pigs'?pgOldCover(id):`<div class="cover"><small>나만의 동화</small><div class="oval pg-cover-art">${pgHome(2,'left:19%;bottom:16%;width:65%')}${pgPig(2,'left:38%;bottom:0;width:32%')}</div><h2>아기 돼지 삼형제</h2></div>`;};
function pgLater(ill,fn,ms){setTimeout(()=>{if(ill.isConnected&&state.story==='pigs')fn();},reduced?0:ms);}
function pgDone(key,v,ill,delay=1100){pgLater(ill,()=>{applyChoice(key,v,null,0);const hint=ill.querySelector('.pg-whisper');if(hint)hint.remove();},delay);}
function pgFlee(a,ill){const i=+a.dataset.from,key=i===0?'pgEscapeStraw':'pgEscapeWood';if(state.choice[key]||ill._pgMoving||!ill.querySelector('.pg-escape').classList.contains('blown'))return;ill._pgMoving=true;ill.querySelector('.pg-escape').classList.add('escaped');pgDone(key,'yes',ill,1450);}
function pgSetHint(ill,t){const h=ill.querySelector('.pg-whisper');if(h){h.textContent=t;h.style.animation='none';h.style.opacity=1}}
Object.assign(JACT,{
 'pg-knockdoor'(a,ill){const sc=ill.querySelector('.pg-scene');if(state.choice.pgBuild||ill._pgMoving)return;ill._pgMoving=true;a.style.display='none';const ds=sc.querySelector('.pg-door-space,.pg-build-door');try{creak()}catch(e){}ds.classList.add('open');sc.classList.add('picked','built');pgLater(ill,()=>sc.classList.add('entered'),900);pgDone('pgBuild','yes',ill,2500);},
 'pg-pick'(a,ill){const key=a.dataset.key,v=a.dataset.v;if(state.choice[key]||ill._pgMoving)return;ill._pgMoving=true;const sc=ill.querySelector('.pg-scene');sc.dataset.pick=v;sc.classList.add('picked');ill.querySelectorAll('.pg-hs').forEach(h=>h.style.display='none');try{creak()}catch(e){}
  if(key==='pgHide'){const ds=sc.querySelector('.pg-door-space');if(v==='inside')pgLater(ill,()=>{ds.classList.add('open');sc.classList.add('entered')},500);pgDone(key,v,ill,2600);}
  else if(key==='pgStop'){pgDone(key,v,ill,v==='pot'?3400:2600);}
  else if(key==='pgEnd'){const ds=sc.querySelector('.pg-door-space');if(v==='soup')pgLater(ill,()=>ds.classList.add('open'),600);pgDone(key,v,ill,3200);}},
 'pg-blow'(a,ill){const sc=ill.querySelector('.pg-escape,.pg-strong-house');if(!sc||sc.classList.contains('blown'))return;const now=Date.now();if(sc._lb&&now-sc._lb<700)return;sc._lb=now;const cue=a.querySelector('.pg-cue');if(cue)cue.style.display='none';
  sc.classList.remove('gust');void sc.offsetWidth;sc.classList.add('gust');try{windPuff()}catch(e){}
  if(sc.classList.contains('pg-strong-house')){pgSetHint(ill,'후우우—! 벽돌집은 꿈쩍도 하지 않아요. 창문도 눌러 보세요.');return}
  const need=sc.dataset.escape==='1'?2:1;sc.dataset.blows=(+sc.dataset.blows||0)+1;
  if(+sc.dataset.blows<need){sc.classList.remove('shake');void sc.offsetWidth;sc.classList.add('shake');pgSetHint(ill,'집이 덜컹거려요! 한 번 더 불게 해 보세요.');return}
  pgLater(ill,()=>{sc.classList.remove('shake');sc.classList.add('blown');pgSetHint(ill,'집이 무너졌어요! 돼지를 오른쪽으로 끌어서 도망치게 해 주세요.')},700);},
 'pg-bolt'(a,ill){if(state.choice.pgBolt||ill._pgMoving)return;ill._pgMoving=true;ill.querySelector('.pg-interior').classList.add('bolted');pgDone('pgBolt','yes',ill,900);},
 'pg-escape'(a,ill){if(!a._pgSuppress)pgFlee(a,ill);},
 'pg-close'(a,ill){if(state.choice.pgBrickDoor||ill._pgMoving)return;ill._pgMoving=true;ill.querySelector('.pg-brick').classList.add('secured');pgLater(ill,()=>{ill.querySelector('.pg-door-space').classList.remove('open');try{creak()}catch(e){}},1350);pgDone('pgBrickDoor','yes',ill,1900);},
 'pg-peek'(a,ill){ill.querySelector('.pg-window-peek').classList.toggle('show');const h=ill.querySelector('.pg-whisper');if(h)h.remove();},
 'pg-cheer'(a){a.classList.remove('pg-cheering');void a.offsetWidth;a.classList.add('pg-cheering');}
});
let pgDrag=null;
document.addEventListener('pointerdown',e=>{const a=e.target.closest('.pg-flee-group');if(!a||a.closest('.pg-escape').classList.contains('escaped'))return;pgDrag={a,ill:a.closest('.ill'),x:e.clientX,y:e.clientY,moved:false};a.setPointerCapture(e.pointerId);e.preventDefault();});
document.addEventListener('pointermove',e=>{if(!pgDrag)return;const d=pgDrag,dx=e.clientX-d.x,dy=e.clientY-d.y;if(Math.hypot(dx,dy)>6)d.moved=true;if(d.moved)d.a.style.transform=`translate(${Math.max(-25,dx)}px,${Math.max(-25,Math.min(25,dy))}px)`;});
document.addEventListener('pointerup',e=>{if(!pgDrag)return;const d=pgDrag;pgDrag=null;d.a.style.transform='';if(d.moved){d.a._pgSuppress=true;setTimeout(()=>d.a._pgSuppress=false,400);if(e.clientX-d.x>35)pgFlee(d.a,d.ill);}});
document.addEventListener('pointercancel',()=>{if(pgDrag){pgDrag.a.style.transform='';pgDrag=null;}});
let pgObjectDrag=null;
document.addEventListener('pointerdown',e=>{const a=e.target.closest('.pg-wolf-blow,.pg-bolt');if(!a)return;pgObjectDrag={a,x:e.clientX,y:e.clientY};a.setPointerCapture(e.pointerId);e.preventDefault();});
document.addEventListener('pointermove',e=>{if(!pgObjectDrag)return;const {a,x,y}=pgObjectDrag,dx=e.clientX-x;if(a.matches('.pg-bolt'))a.style.translate=`${Math.max(0,Math.min(80,dx))}px 0`;});
document.addEventListener('pointerup',e=>{if(!pgObjectDrag)return;const {a,x,y}=pgObjectDrag;pgObjectDrag=null;a.style.translate='';if(Math.hypot(e.clientX-x,e.clientY-y)>12){const act=a.dataset.act;JACT[act](a,a.closest('.ill'));}});
document.addEventListener('pointercancel',()=>{if(pgObjectDrag){pgObjectDrag.a.style.translate='';pgObjectDrag=null;}});

function windPuff(){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume();const t=AC.currentTime,len=AC.sampleRate*1.3,buf=AC.createBuffer(1,len,AC.sampleRate),d=buf.getChannelData(0);for(let i=0;i<len;i++)d[i]=(Math.random()*2-1);const n=AC.createBufferSource();n.buffer=buf;const f=AC.createBiquadFilter();f.type='bandpass';f.frequency.setValueAtTime(500,t);f.frequency.linearRampToValueAtTime(1300,t+.6);f.Q.value=.7;const g=AC.createGain();g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.16,t+.25);g.gain.linearRampToValueAtTime(0,t+1.2);n.connect(f);f.connect(g);g.connect(AC.destination);n.start(t);n.stop(t+1.3)}catch(e){}}

// Two physical roof bays. A drop must land on an unfilled bay; clicks and keyboard
// select a sheaf first, then its destination. Partial progress belongs to this page.
function pgBuildData(ill){return ill._pgBuild||(ill._pgBuild={filled:new Set(),selected:null,busy:false});}
function pgChooseBundle(a,ill){const b=pgBuildData(ill);if(a.disabled||b.busy)return;b.selected=a;ill.querySelectorAll('.pg-straw-bundle').forEach(el=>el.setAttribute('aria-pressed',String(el===a)));ill.querySelector('.pg-roof-building').classList.add('selecting');const h=ill.querySelector('.pg-whisper');if(h)h.textContent='지붕의 비어 있는 골조를 눌러 짚을 얹어 주세요.';}
function pgPlaceBundle(a,ill,bundle){const b=pgBuildData(ill),n=+a.dataset.bay;bundle=bundle||b.selected;if(!bundle||bundle.disabled||b.filled.has(n)||b.busy)return;b.filled.add(n);b.selected=null;bundle.disabled=true;bundle.setAttribute('aria-pressed','false');a.disabled=true;const r=bundle.getBoundingClientRect(),t=a.getBoundingClientRect();bundle.style.transform=`translate(${t.x+t.width/2-r.x-r.width/2}px,${t.y+t.height/2-r.y-r.height/2}px) scale(.8) rotate(-12deg)`;bundle.classList.add('snapping');ill.querySelector('.pg-roof-building').classList.remove('selecting');pgLater(ill,()=>{ill.querySelector('.pg-gap-'+n).classList.add('filled');bundle.classList.add('placed');},350);const h=ill.querySelector('.pg-whisper');if(b.filled.size===2){b.busy=true;if(h)h.textContent='지붕 완성! 이제 집에서 쉴 수 있어요.';ill.querySelector('.pg-going-in').classList.add('pg-cheering');pgLater(ill,()=>JACT['pg-knockdoor']({style:{}},ill),1000);}else if(h)h.textContent='잘 얹었어요. 남은 짚단도 빈 지붕에 올려 주세요.';}
JACT['pg-pick-bundle']=(a,ill)=>{if(!a._pgSkipClick)pgChooseBundle(a,ill);};
JACT['pg-roof-place']=(a,ill)=>pgPlaceBundle(a,ill);
let pgRoofDrag=null;
document.addEventListener('pointerdown',e=>{const a=e.target.closest('.pg-straw-bundle');if(!a||a.disabled)return;const ill=a.closest('.ill');pgChooseBundle(a,ill);pgRoofDrag={a,ill,x:e.clientX,y:e.clientY,moved:false};a.setPointerCapture(e.pointerId);e.preventDefault();});
document.addEventListener('pointermove',e=>{if(!pgRoofDrag)return;const d=pgRoofDrag,dx=e.clientX-d.x,dy=e.clientY-d.y;if(Math.hypot(dx,dy)>5)d.moved=true;if(d.moved){d.a.classList.add('dragging');d.a.style.transform=`translate(${dx}px,${dy}px) rotate(-8deg)`;}});
document.addEventListener('pointerup',e=>{if(!pgRoofDrag)return;const d=pgRoofDrag;pgRoofDrag=null;d.a.classList.remove('dragging');d.a.style.transform='';if(!d.moved)return;d.a._pgSkipClick=true;setTimeout(()=>d.a._pgSkipClick=false,500);const target=Array.from(d.ill.querySelectorAll('.pg-roof-place:not(:disabled)')).find(a=>{const r=a.getBoundingClientRect(),pad=12;return e.clientX>=r.left-pad&&e.clientX<=r.right+pad&&e.clientY>=r.top-pad&&e.clientY<=r.bottom+pad;});if(target)pgPlaceBundle(target,d.ill,d.a);else{const h=d.ill.querySelector('.pg-whisper');if(h)h.textContent='지붕의 나무 골조가 보이는 곳에 놓아 주세요.';}});
document.addEventListener('pointercancel',()=>{if(pgRoofDrag){pgRoofDrag.a.style.transform='';pgRoofDrag.a.classList.remove('dragging');pgRoofDrag=null;}});

function pgRestWolf(style='',cls=''){return `<img class="pg-wolf pg-rest-wolf ${cls}" src="${IMG.pgWolfRest}" style="${style}" alt="풀죽어 앉은 늑대" draggable="false">`;}
function pgSoupTable(style='',cls=''){return `<img class="pg-soup-table ${cls}" src="${IMG.pgSoupTable}" style="position:absolute;${style}" alt="네 그릇의 수프가 놓인 작은 식탁">`;}

function pgNeutral(i,style="",cls=""){return `<span class="pg-pig pg-neutral ${cls}" data-pig="${i}" style="${style}" role="img" aria-label="${PG_NAMES[i]} 아기돼지"><img src="${IMG["pgPigNeutral"+(i+1)]}" alt="" draggable="false"></span>`;}

/* ===== pg-polish-2js ===== */
(function(){
const SVG_PLANK=`<svg viewBox="0 0 120 30"><rect x="3" y="4" width="114" height="22" rx="3" fill="#c08a52" stroke="#5b3a22" stroke-width="3"/><path d="M14 11h40M62 18h44M20 21h22" stroke="#8a5a30" stroke-width="2" stroke-linecap="round" fill="none"/></svg>`;
const SVG_BRICK=`<svg viewBox="0 0 80 40"><rect x="3" y="4" width="74" height="32" rx="3" fill="#cf7254" stroke="#6b3626" stroke-width="3"/><path d="M10 12h22M44 26h24" stroke="#e8977a" stroke-width="3" stroke-linecap="round" fill="none"/></svg>`;
const PILE_PLANK=`<svg viewBox="0 0 160 90"><g stroke="#5b3a22" stroke-width="3"><rect x="10" y="58" width="140" height="22" rx="3" fill="#b9814b"/><rect x="18" y="36" width="130" height="22" rx="3" fill="#c48d55"/><rect x="6" y="14" width="136" height="22" rx="3" fill="#bf8850" transform="rotate(-4 74 25)"/></g><path d="M24 69h40M84 47h40M20 24h44" stroke="#8a5a30" stroke-width="2" fill="none" stroke-linecap="round"/></svg>`;
const PILE_BRICK=`<svg viewBox="0 0 150 100"><g fill="#cf7254" stroke="#6b3626" stroke-width="3"><rect x="5" y="66" width="46" height="28" rx="3"/><rect x="52" y="66" width="46" height="28" rx="3"/><rect x="99" y="66" width="46" height="28" rx="3"/><rect x="28" y="38" width="46" height="28" rx="3"/><rect x="75" y="38" width="46" height="28" rx="3"/><rect x="52" y="10" width="46" height="28" rx="3"/></g></svg>`;
const PGB={1:{key:'pgWoodBuild',lv:[0,20,38,56,100],svg:SVG_PLANK,pile:PILE_PLANK,house:'left:46%;bottom:13%;width:47%',pig:'left:11%;bottom:8%;width:16.3%',pileSt:'left:29%;bottom:5%;width:13%'},
           2:{key:'pgBrickBuild',lv:[0,14,28,42,57,100],svg:SVG_BRICK,pile:PILE_BRICK,house:'left:45%;bottom:10%;width:49%',pig:'left:12%;bottom:8%;width:14%',pileSt:'left:28%;bottom:5%;width:12%'}};
window.pgBuildHouse=function(i){const c=PGB[i],done=!!state.choice[c.key],n=c.lv.length-1;
  return `<div class="pg-scene pg-house-build${done?' done':''}" data-home="${i}" data-step="${done?n:0}" style="--rv:${done?100:0}%"><span class="pg-bh" style="${c.house}">${pgHouse(i,'','pg-bh-ghost')}${pgHouse(i,'','pg-bh-real')}</span>${pgPig(i,c.pig,'pg-builder')}<button class="pg-pile${done?' empty':''}" data-act="pg-build-piece" aria-label="${i===1?'나무판':'벽돌'} 올리기" style="${c.pileSt}">${c.pile}</button></div>`;};
function place(ill,from){const sc=ill.querySelector('.pg-house-build');if(!sc||sc.classList.contains('done')||sc._busy)return;const i=+sc.dataset.home,c=PGB[i],n=c.lv.length-1;let st=+sc.dataset.step;if(st>=n)return;
  sc._busy=true;const r=ill.getBoundingClientRect(),hb=sc.querySelector('.pg-bh').getBoundingClientRect(),pb=(from||sc.querySelector('.pg-pile')).getBoundingClientRect();
  const fp=document.createElement('span');fp.className='pg-flypiece';fp.innerHTML=c.svg;fp.style.left=((pb.left+pb.width*.3-r.left)/r.width*100)+'%';fp.style.top=((pb.top-r.top)/r.height*100)+'%';ill.appendChild(fp);
  const tx=hb.left+hb.width*(.3+.4*((st*37)%10)/10)-r.left, ty=hb.bottom-hb.height*(c.lv[st+1]/100)*(st+1===n?.85:1)-r.top;
  const dx=tx-(pb.left+pb.width*.3-r.left),dy=ty-(pb.top-r.top);
  fp.animate([{transform:'translate(0,0) rotate(0)'},{transform:`translate(${dx*.5}px,${dy*.5-r.height*.18}px) rotate(${i===1?-160:-200}deg)`,offset:.55},{transform:`translate(${dx}px,${dy}px) rotate(-360deg)`}],{duration:620,easing:'ease-in-out',fill:'forwards'});
  const pig=sc.querySelector('.pg-builder');if(pig){pig.classList.remove('hop');void pig.offsetWidth;pig.classList.add('hop')}
  setTimeout(()=>{fp.remove();st++;sc.dataset.step=st;sc.style.setProperty('--rv',c.lv[st]+'%');try{footstep(.35)}catch(e){}
    const du=document.createElement('span');du.className='pg-bdust';du.style.left=(tx/r.width*100)+'%';du.style.top=(ty/r.height*100)+'%';ill.appendChild(du);setTimeout(()=>du.remove(),950);
    sc._busy=false;
    if(st>=n){sc.classList.add('done');sc.querySelector('.pg-pile').classList.add('empty');try{miniDing(.2)}catch(e){}pgDone(c.key,'yes',ill,900);}
  },620);}
JACT['pg-build-piece']=(a,ill)=>{if(!a._skip)place(ill,a)};
let drag=null;
document.addEventListener('pointerdown',e=>{const a=e.target.closest&&e.target.closest('.pg-pile');if(!a||a.classList.contains('empty'))return;const ill=a.closest('.ill'),sc=ill.querySelector('.pg-house-build');if(sc._busy)return;
  const i=+sc.dataset.home,r=ill.getBoundingClientRect();const g=document.createElement('span');g.className='pg-flypiece held';g.innerHTML=PGB[i].svg;g.style.left=((e.clientX-r.left)/r.width*100-3)+'%';g.style.top=((e.clientY-r.top)/r.height*100-2)+'%';g.style.opacity=0;ill.appendChild(g);
  drag={a,ill,g,r,x:e.clientX,y:e.clientY,moved:false};try{a.setPointerCapture(e.pointerId)}catch(_){}e.preventDefault();},true);
document.addEventListener('pointermove',e=>{if(!drag)return;const d=drag;if(Math.hypot(e.clientX-d.x,e.clientY-d.y)>6){d.moved=true;d.g.style.opacity=1}d.g.style.left=((e.clientX-d.r.left)/d.r.width*100-3)+'%';d.g.style.top=((e.clientY-d.r.top)/d.r.height*100-2)+'%';});
document.addEventListener('pointerup',e=>{if(!drag)return;const d=drag;drag=null;if(!d.moved){d.g.remove();return}d.a._skip=true;setTimeout(()=>d.a._skip=false,400);
  const hb=d.ill.querySelector('.pg-bh').getBoundingClientRect(),over=e.clientX>hb.left-20&&e.clientX<hb.right+20&&e.clientY>hb.top-20&&e.clientY<hb.bottom+20;
  if(over){place(d.ill,d.g);d.g.remove()}else{d.g.animate([{opacity:1},{opacity:0}],{duration:250}).onfinish=()=>d.g.remove()}});
const P0=pagePigs;
pagePigs=function(){const P=P0(),C=state.choice;const at=P.findIndex(p=>p.need==='pgBuild');if(at<0)return P;
  const wood={kind:'scene',img:'pgWoodGrove',ar:2,need:'pgWoodBuild',tx:[5,3,39],text:()=>'그 무렵 숲가에서는 둘째가 나무판을 한 장씩 세우며 집을 짓고 있었어요. “나무로 지으면 짚보다 훨씬 튼튼할 거야!”'+(C.pgWoodBuild?' <span class="res">마지막 지붕널까지 올리자 아담한 나무집이 완성됐어요.</span>':''),fx:()=>pgBuildHouse(1)};
  const brick={kind:'scene',img:'pgBrickYard',ar:2,need:'pgBrickBuild',tx:[5,3,39],text:()=>'언덕 위 과수원에서는 셋째가 벽돌을 한 장 한 장 꼼꼼히 쌓고 있었어요. “시간이 걸려도 튼튼하게 지어야 해.”'+(C.pgBrickBuild?' <span class="res">마지막 벽돌을 얹고 지붕까지 덮자, 바람에도 끄떡없을 벽돌집이 완성됐어요.</span>':''),fx:()=>pgBuildHouse(2)};
  P.splice(at+1,0,wood,brick);return P;};
})();

/* ===== jhide-js ===== */
(function(){
const _pf=pagesFor;
pagesFor=function(id){
  const P=_pf(id); if(id!=='jack') return P;
  if(P.some(p=>p&&p.need==='jhide')) return P;
  const i=P.findIndex(p=>p&&p.need==='loot'); if(i<0) return P;
  const C=state.choice, harp=()=>C.loot==='harp';
  const pg={kind:'scene',img:'k7',ar:2,need:'jhide',tx:[3,2,43],
    text:()=>'그때였어요. 코를 골던 거인이 으르렁거리며 뒤척이더니 벌떡 일어나 부엌을 서성이기 시작했어요. 들키면 큰일이에요!'+(C.jhide?' <span class="res">잭은 책장 사이에 납작 숨어 있다가, 거인이 도로 의자에 앉아 코를 골자 살금살금 나왔어요.</span>':' 잭은 책장 귀퉁이를 살짝 들어 그 사이에 숨기로 했어요.'),
    fx:()=>jKitchenRest()+`<div class="k9pick"><img class="k9it ${harp()?'hen':'harp'}" src="${harp()?IMG.hen9:IMG.harp9}" alt="" draggable="false"></div>`+
      `<div class="pgh">`+nj(harp()?'jack_harp_harp_stand':'jack_hen_hen_stand','pgh-jack')+nj('giant_chase','pgh-giant')+`</div>`+
      `<span class="pgh-shade"></span><span class="pgh-flap"></span>`+
      (C.jhide?'':`<button class="hs pgh-hs" data-act="pgh-lift" aria-label="책장 귀퉁이 들기" style="left:92%;top:88%;width:9%;height:16%"></button><span class="pgh-hint">책장 귀퉁이를 눌러 잭을 숨겨요</span>`)};
  return [...P.slice(0,i+1),pg,...P.slice(i+1)];
};
const later=(ill,fn,ms)=>setTimeout(()=>{ if(ill.isConnected) fn() },reduced?0:ms);
const hint=(ill,t)=>{ const h=ill.querySelector('.pgh-hint'); if(h) h.textContent=t };
JACT['pgh-lift']=function(a,ill){
  const st=ill._pgh||0;
  if(st===0){ ill._pgh=1; try{ creak() }catch(e){}
    ill.classList.add('pgh-lift'); hint(ill,'쉿… 거인이 지나가요');
    later(ill,()=>{ ill.classList.add('pgh-up'); for(let k=0;k<8;k++) later(ill,()=>{ try{ footstep(.16) }catch(e){} },k*430) },900);
    later(ill,()=>{ ill.classList.remove('pgh-up'); ill._pgh=2; hint(ill,'발소리가 멀어졌어요. 귀퉁이를 눌러 책장을 내려요') },900+3900);
    return }
  if(st===1){ ill.classList.remove('pgh-shake'); void ill.offsetWidth; ill.classList.add('pgh-shake'); hint(ill,'아직이에요! 조금만 더 숨어 있어요'); return }
  if(st===2){ ill._pgh=3; try{ creak() }catch(e){}
    ill.classList.remove('pgh-lift'); a.style.display='none'; const h=ill.querySelector('.pgh-hint'); if(h) h.remove();
    later(ill,()=>applyChoice('jhide','yes',null,0),900) }
};
})();

/* ===== pgw-js ===== */
(function(){
Object.assign(SKIPN,{ghEnter:'yes',ghWater:'yes',ghBloom:'yes',ghShare:'yes',pgBuild:'yes',pgWoodBuild:'yes',pgBrickBuild:'yes',pgEscapeStraw:'yes',pgHide:'inside',pgEscapeWood:'yes',pgBrickDoor:'yes',pgBolt:'yes',pgWord:'text',pgStop:'cap',pgEnd:'soup'});
/* 벽돌집에 바람 불기: 늑대를 누르면 바람이 불고, 벽돌집은 끄떡없이 버텨요 (글자가 날아가지 않아요) */
const blow0=JACT['pg-blow'];
JACT['pg-blow']=function(a,ill){ const sc=ill.querySelector('.pg-strong-house');
  blow0.call(this,a,ill);
  if(sc&&!state.choice.pgWord&&!ill._pgw){ ill._pgw=1; pgDone('pgWord','text',ill,1500) } };
})();

/* ===== cc-js ===== */
IMG.gawake="img/3a59ff474238.webp";IMG.gsleep="img/6a5493e2d9a8.webp";IMG.ccBird="img/90dc07874782.webp";IMG.ccBg='img/84becf70de59.webp';IMG.ccCastle='img/98be7820a6d6.webp';IMG.ccCloudL='img/325f6c5f25d9.webp';IMG.ccCloudR='img/4dfaa6602a26.webp';
(function(){
SKIPN.cwPath='castle';
const C=()=>state.choice;
window.ccScene=function(){const v=C().cwPath, done=!!v;
  return `<div class="pg-scene cc-scene${done?' cc-done rose':''}" style="--ccp:${done?1:0}">
    ${nj('jack_base_surprised','cc-jack')}
    <img class="cc-castle" src="${IMG.ccCastle}" alt="구름 위의 성" draggable="false">
    <span class="cc-shadow"></span>
    <img class="cc-bird${v==='cloud'?' picked':''}" src="${IMG.ccBird}" alt="구름 위의 새" draggable="false">
    <img class="cc-puff" src="${IMG.ccCloudR}" alt="" draggable="false">
    <div class="cc-cloud cc-l" data-side="l" role="button" tabindex="0" aria-label="왼쪽 구름 걷어내기" style="--cco:${done?1:0}"><img src="${IMG.ccCloudL}" alt="" draggable="false"></div>
    <div class="cc-cloud cc-r" data-side="r" role="button" tabindex="0" aria-label="오른쪽 구름 걷어내기" style="--cco:${done?1:0}"><img src="${IMG.ccCloudR}" alt="" draggable="false"></div>
    ${done?'':`<button class="hs cc-pick" data-act="cc-pick" data-v="castle" aria-label="성문으로 가기" style="left:63%;top:76%"></button><button class="hs cc-pick" data-act="cc-pick" data-v="cloud" aria-label="새가 우는 구름길로 가기" style="left:86.5%;top:42%"></button>`}
    ${done?'':'<span class="cc-hint">구름을 양옆으로 밀어 걷어 보세요</span>'}
  </div>`};
let drag=null;
const prog=sc=>[...sc.querySelectorAll('.cc-cloud')].map(c=>+c.style.getPropertyValue('--cco')||0);
function hint(sc,t){const h=sc.querySelector('.cc-hint'); if(h) h.textContent=t}
function check(sc){ if(sc._rising||sc.classList.contains('rose')) return; const [l,r]=prog(sc); {const rv=((Math.min(l,.65)+Math.min(r,.65))/1.3).toFixed(3); sc.style.setProperty('--rev',rv); const il=sc.closest('.ill'); if(il) il.style.setProperty('--rev',rv);}
  if(l>.15||r>.15) hint(sc,'구름 너머에 뭔가 보여요… 조금 더!');
  if(l>.65&&r>.65){ sc._rising=1; try{miniDing(.18)}catch(e){}
    sc.classList.add('rise'); try{creak()}catch(e){}
    setTimeout(()=>{ if(!sc.isConnected) return; sc.classList.add('rose'); hint(sc,'성문을 두드릴까요, 구름길의 새에게 가 볼까요?') },900) } }
JACT['cc-pick']=function(a,ill){ const sc=ill.querySelector('.cc-scene'); if(!sc||!sc.classList.contains('rose')||C().cwPath) return; const v=a.dataset.v;
  sc.querySelectorAll('.cc-pick').forEach(b=>b.remove()); const h=sc.querySelector('.cc-hint'); if(h) h.remove();
  if(v==='cloud'){ sc.querySelector('.cc-bird').classList.add('picked'); try{miniDing(.2)}catch(e){} } else { try{footstep(.2);setTimeout(()=>footstep(.2),260)}catch(e){} }
  applyChoice('cwPath',v,null,500) };
function camera(){}
document.addEventListener('pointerdown',e=>{ const c=e.target.closest&&e.target.closest('.cc-cloud'); if(!c) return; const sc=c.closest('.cc-scene'); if(!sc||sc.classList.contains('cc-done')||e.button>0) return;
  e.preventDefault(); e.stopPropagation(); camera(); const ill=sc.closest('.ill');
  drag={c,sc,x0:e.clientX,o0:+c.style.getPropertyValue('--cco')||0,w:ill.getBoundingClientRect().width,moved:false}; c.classList.add('held') },true);
addEventListener('pointermove',e=>{ if(!drag) return; const d=drag; const dx=e.clientX-d.x0; if(Math.abs(dx)>5) d.moved=true;
  const max=30*d.w/100; let o=d.o0+(d.c.dataset.side==='l'?-dx:dx)/max; o=Math.max(0,Math.min(1,o)); d.c.style.setProperty('--cco',o.toFixed(3)); check(d.sc) },{passive:true});
function end(){ if(!drag) return; const d=drag; drag=null; d.c.classList.remove('held');
  if(!d.moved){ d.c.style.transition='--cco .6s ease'; d.c.style.setProperty('--cco',1); setTimeout(()=>{d.c.style.transition='';check(d.sc)},620) } else check(d.sc) }
addEventListener('pointerup',end); addEventListener('pointercancel',end);
document.addEventListener('keydown',e=>{ if(e.key!=='Enter'&&e.key!==' ') return; const c=e.target.closest&&e.target.closest('.cc-cloud'); if(!c) return; e.preventDefault(); camera(); c.style.transition='--cco .6s ease'; c.style.setProperty('--cco',1); setTimeout(()=>{c.style.transition='';check(c.closest('.cc-scene'))},620) });
const PF=pagesFor;
pagesFor=function(id){ let P=PF(id); if(id!=='jack') return P;
  P=P.filter(p=>!(p&&p.need==='jhide'));
  const i=P.findIndex(p=>p&&p.need==='cwPath'&&!p.cc); if(i<0) return P; const C=state.choice;
  const pg={kind:'scene',img:'ccBg',ar:2,need:'cwPath',cc:1,cwScene:'fork',tx:[4,4,40],text:()=>'콩나무 꼭대기에 다다르자 눈앞에 두꺼운 구름이 잔뜩 끼어 있었어요. 구름 너머에서 무언가 커다란 그림자가 어른거렸어요.'+(C.cwPath==='cloud'?' <span class="res">구름이 걷히자 하얀 성이 나타났어요. 그런데 옆 구름 위에서 새가 울고 있었어요. 잭은 새에게 가 보기로 했어요.</span>':C.cwPath?' <span class="res">구름이 걷히자 하얀 성이 나타났어요. 잭은 구름을 밟고 성문 쪽으로 걸어갔어요.</span>':''),fx:ccScene};
  /* 꼭대기에 오르면 구름 없이 성이 바로 보여요 (구름 걷기는 없앴어요) */
  P=[...P]; P[i]={...P[i],cc:1};
  // harp wakes the giant on the escape page
  const k=P.findIndex(p=>p&&p.need==='escape');
  if(k>=0&&C.loot==='harp'){ const o=P[k]; P[k]={...o,text:()=>'황금 하프를 품에 안은 잭은 발소리를 죽이고 부엌 문 쪽으로 살금살금 걸어갔어요. 어서 문 쪽으로 가야 해요!'+(C.escape?' <span class="res">그때 하프가 “띠리링~ 주인님, 도둑이에요!” 하고 노래를 불렀어요. 거인이 번쩍 눈을 떴어요!</span>':'')} }
  return P };
// harp sings when Jack runs with it
const auto0=DRAG.k9.auto;
DRAG.k9.auto=function(el,ill){ const harp=state.choice.loot==='harp'&&!state.choice.escape&&!ill._escaping; auto0.call(this,el,ill);
  if(!harp) return; [0,1,2,3,4,5].forEach((n,j)=>setTimeout(()=>fnHarp([2,4,3,5,4,1][j]),250+j*190));
  const b=document.createElement('span'); b.className='jk-harp-say'; b.textContent='♪ 띠리링~ 주인님, 도둑이에요!'; ill.appendChild(b);
  const g=ill.querySelector('.jk-sleep'); if(g){ setTimeout(()=>g.classList.add('jk-wake'),900); setTimeout(()=>{ if(!ill.isConnected) return; const w=document.createElement('img'); w.className='jk-awake'; w.src=IMG.gawake||NIMG.giant_talk; w.alt='잠에서 깬 거인'; ill.appendChild(w); g.classList.add('gone') },2300) } };
})();

/* ===== cg-js ===== */
IMG.chasePano="img/50129c008033.webp";
/* 거인에게서 도망치는 장: 따로 누를 것 없이 잭이 저절로 콩나무까지 달려가요.
   다음 장 화살표를 누르면 바로 콩나무를 타고 내려가요. */
(function(){
const PF=pagesFor;
pagesFor=function(id){const P=PF(id); if(id!=='jack') return P; const k=P.findIndex(p=>p&&p.need==='chase'&&!p.cg); if(k<0) return P; const C=state.choice; const o=P[k];
  P[k]={...o,need:undefined,cg:1,img:null,sound:null,tx:[3,3,46],text:()=>'"이 녀석, 거기 서라!" 잠에서 깬 거인이 성문을 박차고 뛰어나왔어요. 잭은 '+(C.loot==='harp'?'하프를':'암탉을')+' 꼭 안고 콩나무까지 힘껏 달려, 줄기에 훌쩍 매달렸어요.',fx:cgScene};
  return P};
function cgScene(){const C=state.choice, harp=C.loot==='harp', key=harp?'jack_harp_harp_':'jack_hen_hen_';
  return `<div class="cg">
   <div class="cg-world"><img class="cg-bg" src="${IMG.chasePano}" alt="" draggable="false">
    <img class="cg-giant" src="${NIMG.giant_chase}" alt="쫓아오는 거인" draggable="false">
    <span class="cg-jack"><img class="r1" src="${NIMG[key+'run']}" alt="달리는 잭" draggable="false"><img class="r2" src="${NIMG[key+'step']}" alt="" draggable="false"></span>
   </div>
  </div>`}
function pos(ill,j,g){const w=ill.querySelector('.cg-world'), W=w.offsetWidth, V=ill.offsetWidth;
  const xj=(.905-j*.83)*W, xg=(.905-g*.83)*W+V*.07;
  const cam=Math.max(0,Math.min(W-V,xj-V*.42)); w.style.transform=`translateX(${-cam}px)`;
  ill.querySelector('.cg-jack').style.left=xj+'px'; ill.querySelector('.cg-giant').style.left=xg+'px'}
function init(ill){ if(ill._cgInit) return; ill._cgInit=1;
  const c=ill.querySelector('.cg'), J=ill.querySelector('.cg-jack');
  if(reduced){ pos(ill,1,.72); c.classList.add('won'); return }
  let j=0, g=-.07, t0=0, last=0, step=0;
  c.classList.add('running');
  const loop=t=>{ if(!ill.isConnected) return; if(!t0){ t0=t; last=t } const dt=Math.min(.05,(t-last)/1000); last=t;
    j=Math.min(1,j+dt*.36); g=Math.min(j-.2,g+dt*.36);
    if(t-step>150){ step=t; J.classList.toggle('f2'); if(j<1) try{footstep(.05)}catch(e){} }
    pos(ill,j,g);
    if(j>=1){ c.classList.remove('running'); c.classList.add('won'); J.classList.remove('f2'); return }
    requestAnimationFrame(loop) };
  pos(ill,0,-.07); setTimeout(()=>requestAnimationFrame(loop),500) }
new MutationObserver(()=>{ const ill=book.querySelector(':scope > .spread .ill'); if(ill&&ill.querySelector('.cg')) requestAnimationFrame(()=>init(ill)) }).observe(book,{childList:true});
})();

/* ===== text-skip ===== */
document.addEventListener('pointerdown',e=>{
  const st=book.querySelector(':scope > .spread .storytext'); if(!st) return;
  const r=st.getBoundingClientRect(); if(e.clientX<r.left-6||e.clientX>r.right+6||e.clientY<r.top-6||e.clientY>r.bottom+6) return;
  const pend=st.querySelectorAll('.pend'); if(!pend.length) return;
  readTok++; pend.forEach(x=>x.classList.remove('pend'));
},true);

/* ===== pot-end ===== */
(function(){
const pick0=JACT['pg-pick'];
JACT['pg-pick']=function(a,ill){ const isPot=a.dataset.key==='pgStop'&&a.dataset.v==='pot'&&!state.choice.pgStop&&!ill._pgMoving;
  pick0.call(this,a,ill); if(!isPot) return;
  const sc=ill.querySelector('.pg-scene'), flue=sc.querySelector('.pg-flue');
  /* 늑대는 벽난로 입구 안(굴뚝 통로)으로만 보이게, 물 높이에서 잘려 솥에 잠겨요 */
  const box=document.createElement('span'); box.className='pg-flue-w'; box.innerHTML=pgWolf('','pg-dive'); flue.appendChild(box);
  const sp=document.createElement('span'); sp.className='pg-splash2';
  const D=[[-4.6,-5.5,.9,.7,0],[-3.1,-8,.75,.8,.05],[-1.6,-10.5,1,.85,.02],[-.3,-12,.6,.9,.09],[.9,-9,.95,.8,0],[2.4,-10,.7,.85,.06],[3.8,-7,.85,.75,.03],[5.2,-4.5,.6,.65,.1],[-6,-3,.55,.6,.08],[6.4,-2.6,.5,.6,.04],[-2.2,-6,.5,.7,.13],[1.6,-5.5,.55,.7,.15]];
  sp.innerHTML='<u></u><u class="u2"></u>'+D.map(([dx,h,z,t,d])=>`<b style="--dx:${dx}cqw;--h:${h}cqh;--z:${z};--t:${t}s;--d:${d}s"><i></i></b>`).join('')+[0,1,2,3,4].map(n=>`<s style="--n:${n};--x:${[-4,2,-1,4,-3][n]}cqw"></s>`).join('')+[0,1,2,3].map(n=>`<em style="--n:${n};--x:${[-3,1,3.5,-1][n]}cqw"></em>`).join('');
  flue.appendChild(sp);
  pgLater(ill,()=>{ sc.classList.add('splashed'); try{windPuff()}catch(e){} },1420) };
const P0=pagePigs;
pagePigs=function(){ const P=P0(); if(state.choice.pgStop!=='pot') return P; const C=state.choice;
  const Q=P.filter(p=>p.need!=='pgEnd');
  const e=Q.findIndex((p,i)=>i>0&&!p.need&&p.kind==='scene'&&Q[i-1].need==='pgStop');
  if(e>=0) Q[e]={...Q[e],text:'늑대가 사라진 뒤 삼형제는 함께 무너진 집들을 다시 지었어요. 첫째와 둘째는 셋째에게 튼튼하게 짓는 법을 배웠어요. 그 뒤로 삼형제는 서로 도우며 오래오래 행복하게 살았어요.'};
  return Q };
})();

/* ===== desk-pop-js ===== */
(function(){
const POP=[];
const travel=document.getElementById('travel');
function rel(el,ill){const r=el.getBoundingClientRect(),R=ill.getBoundingClientRect();return {l:(r.left-R.left)/R.width*100,r:(r.right-R.left)/R.width*100,b:(r.bottom-R.top)/R.height*100,h:r.height}}
function prep(ill,def){
  ill.dataset.pop='1';
  def.cards.forEach((sels,ci)=>{
    const els=sels.flatMap(s=>[...ill.querySelectorAll(s)]).filter(e=>!e.closest('.pop-stand')); if(!els.length) return;
    const parent=els[0].parentElement; let foot=0,l=100,r=0;
    els.forEach(e=>{const m=rel(e,ill);if(m.h>2&&!e.classList.contains('hs')){foot=Math.max(foot,m.b);l=Math.min(l,m.l);r=Math.max(r,m.r)}});
    if(!foot) return; foot=Math.min(foot,99.5);
    const a=parent.getBoundingClientRect(),R=ill.getBoundingClientRect(); const pt=(a.top-R.top)/R.height*100, ph=a.height/R.height*100;
    const w=document.createElement('span'); w.className='pop-stand'; w.style.setProperty('--foot',((foot-pt)/ph*100)+'%'); w.style.setProperty('--pd',(ci*.28)+'s');
    parent.insertBefore(w,els[0]); els.forEach(e=>w.appendChild(e));
    const z=Math.max(...els.map(e=>+getComputedStyle(e).zIndex||0)); if(z) w.style.zIndex=z;
    const sh=document.createElement('span'); sh.className='pop-shadow'; sh.style.cssText=`left:${l}%;width:${r-l}%;top:${foot}%;--pd:${ci*.28}s`; ill.appendChild(sh);
  });
  ill.classList.add('pop3d');
}
(function(){let on=false,tapped=false;const card=document.createElement('div');card.className='read-card';card.setAttribute('aria-hidden','true');document.body.appendChild(card);
const set=v=>{if(v===on)return;on=v;travel.classList.toggle('readtext',v);
  if(v){const t=book.querySelector(':scope > .spread .storytext');if(!t){on=false;travel.classList.remove('readtext');return}
    const p=t.querySelector('p')||t;card.innerHTML=p.innerHTML;const cs=getComputedStyle(p);card.style.fontFamily=cs.fontFamily;card.style.fontWeight=cs.fontWeight;card.style.letterSpacing=cs.letterSpacing;card.style.fontSize=Math.max(15,parseFloat(cs.fontSize)*1.02)+'px';card.style.lineHeight='1.7';const r=t.getBoundingClientRect();const W=Math.min(innerWidth-32,Math.max(r.width*1.22,320));
    card.style.width=W+'px';card.style.left=Math.max(16,Math.min(r.left-12,innerWidth-W-16))+'px';card.style.top=Math.max(16,r.top-12)+'px';requestAnimationFrame(()=>card.classList.add('on'))}
  else card.classList.remove('on')};
const hit=(x,y)=>{const t=book.querySelector(':scope > .spread .storytext');if(!t)return false;const r=t.getBoundingClientRect();return x>=r.left-8&&x<=r.right+8&&y>=r.top-8&&y<=r.bottom+8};
addEventListener('pointermove',e=>{ if(!travel.classList.contains('popbook')){set(false);return} if(e.pointerType==='touch') return; set(hit(e.clientX,e.clientY)); if(on){const t=book.querySelector(':scope > .spread .storytext p');if(t&&card.innerHTML!==t.innerHTML)card.innerHTML=t.innerHTML} },{passive:true});
addEventListener('pointerdown',e=>{ if(!travel.classList.contains('popbook')){set(false);return} if(e.pointerType==='touch'){ set(hit(e.clientX,e.clientY)&&!on) } },{passive:true,capture:true});
new MutationObserver(()=>set(false)).observe(book,{childList:true});})();
let wait=null;
function check(){
  clearTimeout(wait);
  const sp=book.querySelector(':scope > .spread'); const ill=sp&&sp.querySelector('.ill');
  const def=ill&&POP.find(p=>ill.querySelector(p.when));
  if(!def){travel.classList.remove('popbook');return}
  travel.classList.remove('popbook');
  const go=()=>{ if(state.busy||book.querySelector('.flipper')){wait=setTimeout(go,80);return}
    const cur=book.querySelector(':scope > .spread .ill'); if(cur!==ill) return;
    if(!ill.dataset.pop) prep(ill,def); void travel.offsetWidth; travel.classList.add('popbook'); };
  wait=setTimeout(go,60);
}
new MutationObserver(check).observe(book,{childList:true});
new MutationObserver(()=>{ if(reader.hidden) travel.classList.remove('popbook') }).observe(reader,{attributes:true,attributeFilter:['hidden']});
})();

/* ===== kids12-react ===== */
(function(){const A0=applyChoice;applyChoice=function(k,v,...r){ if(k==='clue'){ const ill=book.querySelector(':scope > .spread .ill'); if(ill) ill.querySelectorAll('.kid12').forEach(e=>{e.classList.remove('saw-map','saw-bell');void e.offsetWidth;e.classList.add('saw-'+v)}) } return A0.call(this,k,v,...r) };})();

/* ===== house-build2 ===== */
(function(){
const HB={1:{key:'pgWoodBuild',un:'img/wood_unfinished.webp',piece:'img/wood_piece.webp',holes:[[231,315,148,53],[454,299,155,64]],house:'left:46%;bottom:13%;width:47%',pig:'left:11%;bottom:8%;width:16.3%',name:'지붕 조각'},
          2:{key:'pgBrickBuild',un:'img/brick_unfinished.webp',piece:'img/brick_piece.webp',holes:[[295,571,66,40],[590,532,60,42]],house:'left:45%;bottom:10%;width:49%',pig:'left:12%;bottom:8%;width:14%',name:'벽돌'}};
const pc=(v,t)=>(v/t*100).toFixed(2)+'%';
pgBuildHouse=function(i){const c=HB[i],done=!!state.choice[c.key];
  return `<div class="pg-scene hb2${done?' done':''}" data-home="${i}"><span class="hb2-house" style="${c.house}"><img class="hb2-un" src="${c.un}" alt="" draggable="false">${c.holes.map(([x,y,w,h],k)=>`<span class="hb2-hole" data-k="${k}" style="left:${pc(x,1000)};top:${pc(y,750)};width:${pc(w,1000)};height:${pc(h,750)}"><img class="hb2-fill" src="${c.piece}" alt="" draggable="false"></span>`).join('')}${pgHouse(i,'','hb2-done')}</span>${pgPig(i,c.pig,'pg-builder')}${done?'':c.holes.map((_,k)=>`<button class="hb2-piece hb2-p${i}" data-act="hb2-pick" data-k="${k}" aria-label="${c.name} ${k+1} 끼우기" style="left:${28+k*11}%;bottom:${4+k*3}%;rotate:${k?8:-6}deg"><img src="${c.piece}" alt="" draggable="false"></button>`).join('')}</div>`;};
function fill(ill,btn,k){const sc=ill.querySelector('.hb2');if(!sc||sc.classList.contains('done'))return;const hole=sc.querySelectorAll('.hb2-hole')[k];if(!hole||hole.classList.contains('on'))return;
  const r=btn.getBoundingClientRect(),h=hole.getBoundingClientRect();btn.style.transition='transform .5s cubic-bezier(.4,1.3,.5,1),opacity .2s .45s';
  btn.style.transform=`translate(${h.left+h.width/2-(r.left+r.width/2)}px,${h.top+h.height/2-(r.top+r.height/2)}px) scale(${h.width/r.width})`;btn.style.rotate='0deg';btn.disabled=true;
  setTimeout(()=>{btn.style.opacity=0;hole.classList.add('on');try{footstep(.3)}catch(e){}const p=sc.querySelector('.pg-builder');if(p){p.classList.remove('hop');void p.offsetWidth;p.classList.add('hop')}
    if(sc.querySelectorAll('.hb2-hole.on').length===2){setTimeout(()=>{sc.classList.add('done');try{miniDing(.2)}catch(e){}pgDone(HB[+sc.dataset.home].key,'yes',ill,900)},350)}},480);}
JACT['hb2-pick']=(a,ill)=>{if(a._drag)return;const sc=ill.querySelector('.hb2');const free=[...sc.querySelectorAll('.hb2-hole:not(.on)')][0];if(free)fill(ill,a,+free.dataset.k)};
let d=null;
document.addEventListener('pointerdown',e=>{const b=e.target.closest&&e.target.closest('.hb2-piece');if(!b||b.disabled)return;d={b,x:e.clientX,y:e.clientY,moved:false};try{b.setPointerCapture(e.pointerId)}catch(_){}},true);
document.addEventListener('pointermove',e=>{if(!d)return;const dx=e.clientX-d.x,dy=e.clientY-d.y;if(Math.hypot(dx,dy)>6)d.moved=true;if(d.moved){d.b.classList.add('held');d.b.style.transform=`translate(${dx}px,${dy}px)`}});
document.addEventListener('pointerup',e=>{if(!d)return;const D=d;d=null;D.b.classList.remove('held');if(!D.moved)return;D.b._drag=true;setTimeout(()=>D.b._drag=false,300);
  const ill=D.b.closest('.ill'),sc=ill.querySelector('.hb2');let best=null;sc.querySelectorAll('.hb2-hole:not(.on)').forEach(h=>{const r=h.getBoundingClientRect();const cx=r.left+r.width/2,cy=r.top+r.height/2;const dist=Math.hypot(e.clientX-cx,e.clientY-cy);if(dist<Math.max(r.width,r.height)*1.6&&(!best||dist<best[0]))best=[dist,h]});
  if(best){D.b.style.transform='';fill(ill,D.b,+best[1].dataset.k)}else{D.b.style.transition='transform .35s ease';D.b.style.transform='';setTimeout(()=>D.b.style.transition='',380)}});
})();

/* ===== mybook-js ===== */
(()=>{
/* 표지 색: 메인 숫자 색(과자색·초록·분홍) + 여러 색 */
const MB_COLORS=['#b0702f','#2a8a40','#dd5a83','#c9651c','#2d3666','#17171e','#e2b64c','#ead3a9','#b8c39f','#2f5d61','#b9aedb'];
const TALE_COL={hansel:'#b0702f',jack:'#2a8a40',pigs:'#dd5a83'};
const ICO=d=>`<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const STORY_ICON={
  hansel:ICO('<path d="M22 86V50L50 26l28 24v36z"/><path d="M14 54 50 20l36 34"/><path d="M42 86V68a8 8 0 0 1 16 0v18"/><circle cx="32" cy="60" r="5"/><circle cx="68" cy="60" r="5"/><path d="M24 46q6.5 6 13 0 6.5 6 13 0 6.5 6 13 0 6.5 6 13 0"/><path d="M88 86V64"/><circle cx="88" cy="57" r="7"/><path d="M6 86h88"/>'),
  jack:ICO('<path d="M48 94C42 74 58 62 50 44S52 18 62 8"/><path d="M49 74c-13-1-19-9-17-16 10 1 15 7 17 16zM52 54c12-1 18-8 16-15-9 0-14 6-16 15zM55 32c-9 0-13-6-12-11 7 1 11 5 12 11z"/><path d="M60 15h26a7 7 0 0 0-7-9 9 9 0 0 0-16 1 6 6 0 0 0-3 8z"/><path d="M10 94h80"/>'),
  pigs:ICO('<path d="M8 86V66l12-11 12 11v20zM36 86V58l14-13 14 13v28zM68 86V62l12-11 12 11v24z"/><path d="M16 86V76h8v10M46 86V72h8v14M76 86V74h8v12"/><path d="M38 64h24M70 68h20M70 73h20" opacity=".55"/><path d="M4 86h92"/>')};
const MARK_SVG={
  star:ICO('<path d="M46 14l7.5 26.5L80 48l-26.5 7.5L46 82l-7.5-26.5L12 48l26.5-7.5z" fill="currentColor" stroke="none"/><path d="M80 12l2.6 8.4L91 23l-8.4 2.6L80 34l-2.6-8.4L69 23l8.4-2.6z" fill="currentColor" stroke="none"/><circle cx="82" cy="78" r="3" fill="currentColor" stroke="none"/>'),
  moon:ICO('<path d="M60 12a38 38 0 1 0 26 62A31 31 0 0 1 60 12z"/><path d="M84 18l1.8 5.2L91 25l-5.2 1.8L84 32l-1.8-5.2L77 25l5.2-1.8z" fill="currentColor" stroke="none"/><circle cx="70" cy="44" r="2.6" fill="currentColor" stroke="none"/>'),
  none:'<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" aria-hidden="true"><circle cx="10" cy="10" r="6.5"/><path d="M5.4 14.6l9.2-9.2"/></svg>'};
const MARKS=[['story','이야기 그림'],['star','별'],['moon','달'],['none','그림 없음']];
const markSVG=(k,id)=>k==='none'?'':k==='star'||k==='moon'?MARK_SVG[k]:(STORY_ICON[id]||'');
const okColor=c=>/^#[0-9a-f]{6}$/i.test(c||'');
const FONT='"Pretendard Variable","Pretendard",-apple-system,BlinkMacSystemFont,"Apple SD Gothic Neo","Noto Sans KR","Malgun Gothic",sans-serif';
const PEN='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20l4.2-1L18.6 8.6a2.1 2.1 0 0 0-3-3L5.2 16 4 20z"/><path d="M13.9 7.3l2.9 2.9"/></svg>';
const SAVE='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v11"/><path d="M7.5 10.5 12 15l4.5-4.5"/><path d="M5 19.5h14"/></svg>';
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
/* 한 번 읽을 때마다 새 책: 이번에 읽는 동안 꾸민 것만 이어서 보여 줘요 (예전에 꾸민 책은 불러오지 않아요) */
window.MB_RUN=Date.now().toString(36)+Math.random().toString(36).slice(2,7);
const load=id=>{try{const d=JSON.parse(localStorage.getItem('mybook:'+id)||'{}')||{};return d.run===window.MB_RUN?d:{}}catch(e){return {}}};
const store=(id,d)=>{try{localStorage.setItem('mybook:'+id,JSON.stringify(d))}catch(e){}};
const SH=()=>(window.ModuShelf&&window.ModuShelf.on)?window.ModuShelf:null;
const SHELFI='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="16" width="17" height="4.2" rx="1"/><rect x="5.5" y="10.6" width="13" height="4.2" rx="1"/><rect x="4.5" y="5.2" width="12" height="4.2" rx="1"/></svg>';
const BRUSH='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.5 4.5l5 5L10 19H5v-5z"/><path d="M12.5 6.5l5 5"/></svg>';
const PENS=['#2b2118','#fbf6ea','#d9483b','#f2b632','#3d8b4f','#3f6fd1','#e57aa6'];
const DRAW_MAX=60000;
/* 그림은 표지 크기에 대한 비율(0~1000)로 저장해요: {c:색 또는 'e'(지우개), w:굵기, p:[x,y,x,y,…]} */
function paintStrokes(x,strokes,W,H,wRef){
  x.save();x.lineCap='round';x.lineJoin='round';
  for(const s of strokes||[]){
    const p=s.p||[];if(p.length<2) continue;
    x.globalCompositeOperation=s.c==='e'?'destination-out':'source-over';
    x.strokeStyle=x.fillStyle=s.c==='e'?'#000':s.c;x.lineWidth=Math.max(.5,s.w/1000*(wRef||W));
    const X=i=>p[i]/1000*W,Y=i=>p[i+1]/1000*H;
    if(p.length===2){x.beginPath();x.arc(X(0),Y(0),x.lineWidth/2,0,Math.PI*2);x.fill();continue}
    x.beginPath();x.moveTo(X(0),Y(0));
    for(let i=2;i<p.length-2;i+=2){x.quadraticCurveTo(X(i),Y(i),(X(i)+X(i+2))/2,(Y(i)+Y(i+2))/2)}
    x.lineTo(X(p.length-2),Y(p.length-2));x.stroke();
  }
  x.restore();
}
/* 책장에 꽂을 때: 너무 크면 점을 솎아서 줄여요 */
function packDrawing(M){
  const S=M.strokes;let st={};FACES.forEach(k=>{const v=((S&&S[k])||[]).filter(s=>s.p&&s.p.length>=2);if(v.length) st[k]=v});
  const extra={...(M.m&&M.m!=='story'?{m:M.m}:{}),...(M.k&&M.k.length?{k:M.k}:{}),...(M.p&&M.p.length?{p:M.p}:{})};
  const pack=()=>JSON.stringify({...st,...extra});
  let out=pack();
  for(let n=0;n<6&&out.length>DRAW_MAX;n++){for(const k in st) st[k]=st[k].map(s=>({c:s.c,w:s.w,p:s.p.filter((v,i)=>(i>>1)%2===0||i>=s.p.length-2)}));out=pack()}
  if(out.length>DRAW_MAX){st={};out=pack()}
  return out==='{}'?'':out;
}
function markOf(str){try{const v=JSON.parse(str||'{}');return v&&MARKS.some(([k])=>k===v.m)?v.m:'story'}catch(e){return 'story'}}
function unpackStrokes(str){try{const a=JSON.parse(str||'[]');return Array.isArray(a)?a.filter(s=>s&&Array.isArray(s.p)&&(s.c==='e'||/^#[0-9a-f]{6}$/i.test(s.c))):[]}catch(e){return []}}
function sameChoices(a,b){a=a||{};b=b||{};const ka=Object.keys(a).filter(k=>a[k]!=null),kb=Object.keys(b).filter(k=>b[k]!=null);return ka.length===kb.length&&ka.every(k=>String(a[k])===String(b[k]))}
/* 모두의 책장에서 꺼낸 책을 그 사람이 고른 길 그대로 읽는 중인지 */
function sharedNow(){const b=window.SHARED_BOOK;if(!b||b.story!==state.story) return null;let p;try{p=JSON.parse(b.path||'{}')}catch(e){return null}return sameChoices(p,state.choice)?b:null}
function inkFor(hex){const n=parseInt(hex.replace('#',''),16),r=n>>16&255,g=n>>8&255,b=n&255;return (0.299*r+0.587*g+0.114*b)/255>.62?'#2a1f14':'#fbf6ea'}
function say(msg){const t=document.getElementById('toast');if(!t)return;t.textContent=msg;t.classList.add('on');clearTimeout(t._mb);t._mb=setTimeout(()=>t.classList.remove('on'),2800)}
/* =========================================================
   덮은 책 꾸미기 — 메인에서 보던 책처럼 색·제목·그림을 골라 표지를 만들고,
   끌어서 360도로 돌려 보며 앞표지·책등·뒤표지 어디든 그려요
   ========================================================= */
const FACES=['f','s','b'];
const FACE_NAME={f:'앞표지',s:'책등',b:'뒤표지'};
const FACE_ANGLE={f:0,s:88,b:180};   // 책등은 88°: 딱 90°면 브라우저가 그 면을 누를 수 없게 처리해서 살짝 덜 돌려요
function normStrokes(v){if(Array.isArray(v)) return {f:v,s:[],b:[]};const o={f:[],s:[],b:[]};if(v&&typeof v==='object') FACES.forEach(k=>{if(Array.isArray(v[k])) o[k]=v[k]});return o}
const STICKERS=[["hansel", "hansel", "헨젤", "img/stk-hansel.webp"], ["gretel", "hansel", "그레텔", "img/stk-gretel.webp"], ["witch", "hansel", "마녀", "img/stk-witch.webp"], ["lolli", "hansel", "막대사탕", "img/stk-lolli.webp"], ["cookie", "hansel", "하트 쿠키", "img/stk-cookie.webp"], ["bread", "hansel", "빵", "img/stk-bread.webp"], ["bluebird", "hansel", "파랑새", "img/stk-bluebird.webp"], ["key", "hansel", "열쇠", "img/stk-key.webp"], ["jack", "jack", "잭", "img/stk-jack.webp"], ["hen", "jack", "암탉", "img/stk-hen.webp"], ["egg", "jack", "황금알", "img/stk-egg.webp"], ["harp", "jack", "하프", "img/stk-harp.webp"], ["bean", "jack", "콩", "img/stk-bean.webp"], ["cow", "jack", "소", "img/stk-cow.webp"], ["giant", "jack", "거인", "img/stk-giant.webp"], ["sprout", "jack", "새싹", "img/stk-sprout.webp"], ["pig1", "pigs", "첫째 돼지", "img/stk-pig1.webp"], ["pig2", "pigs", "둘째 돼지", "img/stk-pig2b.webp"], ["pig3", "pigs", "셋째 돼지", "img/stk-pig3.webp"], ["wolf", "pigs", "늑대", "img/stk-wolf.webp"], ["brickhouse", "pigs", "벽돌집", "img/stk-brickhouse.webp"], ["pot", "pigs", "냄비", "img/stk-pot.webp"], ["straw", "pigs", "짚단", "img/stk-straw.webp"], ["brick", "pigs", "벽돌", "img/stk-brick.webp"], ["sparkle", "all", "반짝", "img/stk-sparkle.webp"], ["sun", "all", "해", "img/stk-sun.webp"], ["flower", "all", "꽃", "img/stk-flower.webp"], ["heart", "all", "하트", "img/stk-heart.webp"]];
const STICK_BY={};STICKERS.forEach(([i,st,l,src])=>STICK_BY[i]={st,l,src});
const STK_MAX=40;
let stkUid=0;
const stkTag=o=>{Object.defineProperty(o,'u',{value:++stkUid,enumerable:false,writable:true});return o};
const clampN=(v,a,b,d)=>{v=+v;return isFinite(v)?Math.max(a,Math.min(b,Math.round(v))):d};
/* 스티커: {i:종류, f:면, x·y:가운데(0~1000), s:면 너비에 대한 크기(0~1000), r:기울기(도)} */
function normStk(a){return (Array.isArray(a)?a:[]).filter(o=>o&&STICK_BY[o.i]&&FACES.includes(o.f)).slice(0,STK_MAX)
  .map(o=>stkTag({i:o.i,f:o.f,x:clampN(o.x,0,1000,500),y:clampN(o.y,0,1000,500),s:clampN(o.s,40,1000,300),r:clampN(o.r,-180,180,0)}))}
function stkOf(str){try{const v=JSON.parse(str||'{}');return normStk(v&&v.k)}catch(e){return []}}
/* 면 끝에 걸친 스티커는 진짜 스티커처럼 옆 면으로 이어 붙어요.
   펼친 겉표지 [뒤표지 | 책등 | 앞표지] 를 한 줄로 놓고 앞표지 너비를 1000으로 잡아, 다른 면에 걸친 부분을 그 면의 좌표로 옮겨요 */
const SPINE_R=3.4/36;
function stkWrap(list,k,r){
  r=r>0?r:SPINE_R;const W={f:1000,s:1000*r,b:1000},X={f:0,s:-1000*r,b:-1000*r-1000},out=[];
  for(const o of list||[]){
    if(o.f===k){out.push({o,x:o.x,s:o.s,own:true});continue}
    const w=W[o.f],cx=X[o.f]+o.x*w/1000,half=o.s*w/1000*.85;
    if(cx+half<=X[k]||cx-half>=X[k]+W[k]) continue;
    out.push({o,x:(cx-X[k])/W[k]*1000,s:o.s*w/W[k],own:false});
  }
  return out;
}
const STAMPS=[["h-hansel","hansel","헨젤","img/stp3-h-hansel.webp",1.0],["h-gretel","hansel","그레텔","img/stp3-h-gretel.webp",1.0],["h-witch","hansel","마녀","img/stp3-h-witch.webp",1.2381],["h-bird","hansel","파랑새","img/stp3-h-bird.webp",1.2381],["h-lolli","hansel","막대사탕","img/stp3-h-lolli.webp",1.0764],["h-key","hansel","열쇠","img/stp3-h-key.webp",0.3977],["j-jack","jack","잭","img/stp3-j-jack.webp",1.0],["j-giant","jack","거인","img/stp3-j-giant.webp",1.0],["j-hen","jack","암탉","img/stp3-j-hen.webp",1.2381],["j-harp","jack","하프","img/stp3-j-harp.webp",1.2381],["j-egg","jack","황금알","img/stp3-j-egg.webp",1.2941],["j-bean","jack","콩","img/stp3-j-bean.webp",0.8727],["p-pig1","pigs","첫째","img/stp3-p-pig1.webp",1.0],["p-pig2","pigs","둘째","img/stp3-p-pig2b.webp",1.0],["p-pig3","pigs","셋째","img/stp3-p-pig3.webp",1.0],["p-wolf","pigs","늑대","img/stp3-p-wolf.webp",1.2381],["p-house","pigs","벽돌집","img/stp3-p-house.webp",1.2381],["p-pot","pigs","냄비","img/stp3-p-pot.webp",0.4955],["c-good","all","별","img/stp3-c-good.webp",1.0],["c-heart","all","하트","img/stp3-c-heart.webp",0.9045]];
const STAMP_BY={};STAMPS.forEach(([i,st,l,src,ar])=>STAMP_BY[i]={st,l,src,ar});
const INKS=[['#2f5fbf','파랑'],['#c9403a','빨강'],['#2f7d4f','초록'],['#6a4bb0','보라'],['#3a2a22','검정'],['#fbf6ea','흰색']];
const STP_MAX=40;
let stpUid=0;
const stpTag=o=>{Object.defineProperty(o,'u',{value:++stpUid,enumerable:false,writable:true});return o};
const okInk=c=>INKS.some(([h])=>h===c);
/* 도장: {i:종류, f:면, x·y:가운데(0~1000), s:면 너비에 대한 크기(0~1000), r:기울기, c:잉크 색, n:잉크 얼룩 모양} */
function normStp(a){return (Array.isArray(a)?a:[]).filter(o=>o&&STAMP_BY[o.i]&&FACES.includes(o.f)).slice(0,STP_MAX)
  .map(o=>stpTag({i:o.i,f:o.f,x:clampN(o.x,0,1000,500),y:clampN(o.y,0,1000,500),s:clampN(o.s,40,1000,300),r:clampN(o.r,-180,180,0),c:okInk(o.c)?o.c:INKS[0][0],n:clampN(o.n,1,999999,7)}))}
function stpOf(str){try{const v=JSON.parse(str||'{}');return normStp(v&&v.p)}catch(e){return []}}
function seeded(seed){let a=seed>>>0;return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
/* 도장 모양에 잉크를 묻혀요: 한쪽은 조금 옅고, 잉크가 덜 묻은 자국이 군데군데 */
function inkify(im,o,W){
  W=Math.max(8,Math.round(W));const H=Math.max(8,Math.round(W*im.naturalHeight/im.naturalWidth));
  const c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');
  x.drawImage(im,0,0,W,H);x.globalCompositeOperation='source-in';x.fillStyle=o.c;x.fillRect(0,0,W,H);
  const R=seeded(o.n*7919+13);x.globalCompositeOperation='destination-out';
  const a=R()*Math.PI*2,cx=W/2,cy=H/2,L=Math.max(W,H)*.6;
  const g=x.createLinearGradient(cx-Math.cos(a)*L,cy-Math.sin(a)*L,cx+Math.cos(a)*L,cy+Math.sin(a)*L);
  g.addColorStop(0,`rgba(0,0,0,${.28+R()*.22})`);g.addColorStop(.5,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,0,W,H);
  for(let k=0;k<6;k++){x.fillStyle=`rgba(0,0,0,${.1+R()*.16})`;x.beginPath();x.ellipse(R()*W,R()*H,W*(.05+R()*.1),H*(.03+R()*.07),R()*3,0,7);x.fill()}
  const u=W/400,n=Math.round(W*H/(150*u*u));
  for(let k=0;k<n;k++){x.fillStyle=`rgba(0,0,0,${.25+R()*.6})`;x.beginPath();x.arc(R()*W,R()*H,(.4+R()*1.3)*u,0,7);x.fill()}
  return c;
}
const okStroke=s=>s&&Array.isArray(s.p)&&(s.c==='e'||/^#[0-9a-f]{6}$/i.test(s.c));
function unpackDrawing(str){let v;try{v=JSON.parse(str||'[]')}catch(e){v=[]}const o=normStrokes(v);FACES.forEach(k=>o[k]=o[k].filter(okStroke));return o}
const strokeCount=S=>FACES.reduce((n,k)=>n+S[k].length,0);

const mbPrevRender=render;
render=function(i){
  const sp=mbPrevRender(i);
  const p=pagesFor(state.story)[i];
  if(p&&p.kind==='fin'){try{decorate(sp)}catch(e){console.warn('mybook',e)}}
  else if(p&&p.kind==='scene'){try{pageHelp(sp,p)}catch(e){console.warn('mybook help',e)}}
  return sp;
};

/* 마지막 장: '책을 덮고 표지 꾸미기' 버튼과 이 책의 정보(제목·지은이·색·그림)를 준비해요 */
function decorate(sp){
  const id=state.story,s=STORIES[id];
  const R=sp.querySelector('.page.R'),crin=sp.querySelector('.crin');
  if(!s||!R||!crin||sp._mb) return;
  const shared=sharedNow();
  const d=shared?{t:shared.title,a:shared.author,c:shared.color,m:markOf(shared.drawing),s:unpackDrawing(shared.drawing)}:load(id);
  const c=okColor(d.c)?d.c:(TALE_COL[id]||MB_COLORS[0]);
  const M=sp._mb={id,shared,t:d.t||'',a:d.a||'',c:c.toLowerCase(),m:MARKS.some(([k])=>k===d.m)?d.m:'story',strokes:normStrokes(d.s),k:shared?stkOf(shared.drawing):normStk(d.k),p:shared?stpOf(shared.drawing):normStp(d.p),hist:[],posted:null,ui:null,closed:false};
  const label=shared?'책을 덮고 표지 보기':'책을 덮고 표지 꾸미기';
  R.insertAdjacentHTML('beforeend',`<button class="mb-cta" type="button">${PEN}<span>${label}</span></button>`);
  const crt=crin.querySelector('.crt');
  if(crt){crt.dataset.orig=crt.textContent;crt.insertAdjacentHTML('afterend','<p class="mb-byline"></p>')}
  syncCredits(sp);
  const go=()=>closeToCover(sp);
  /* 단추를 눌러도 이야기 글이 한꺼번에 펼쳐지지 않게(덮이기 직전에 글이 바뀌어 보이지 않게) 여기서 멈춰요 */
  const cta=sp.querySelector('.mb-cta'); if(cta) cta.addEventListener('click',e=>{e.stopPropagation();go()});
  if(shared){
    sp.classList.add('shared-cover');
    coverCanvas('f',M,2,400,400,400/36).then(cv=>{const art=sp.querySelector('.page.L .finart');if(!art) return;cv.className='fin-cover';cv.setAttribute('role','img');cv.setAttribute('aria-label',`${M.t} 표지`);art.appendChild(cv)}).catch(e=>console.warn('shared cover',e));
  }
  const link=crin.querySelector('.mb-link'); if(link) link.addEventListener('click',go);
}
function syncCredits(sp){
  const M=sp._mb,crt=sp.querySelector('.credits .crt'),by=sp.querySelector('.credits .mb-byline');
  if(crt) crt.textContent=M.t||crt.dataset.orig; if(by) by.textContent=M.a?`지은이 ${M.a}`:'';
}
const mbSave=sp=>{const M=sp._mb;if(M&&!M.shared) store(M.id,{run:window.MB_RUN,t:M.t,a:M.a,c:M.c,m:M.m,s:M.strokes,k:M.k,p:M.p})};
const mbSig=M=>[M.t,M.a,M.c,M.m,JSON.stringify(M.k||[]),JSON.stringify(M.p||[]),...FACES.map(k=>M.strokes[k].length+':'+M.strokes[k].reduce((n,s)=>n+s.p.length,0))].join('|');

/* ---------- 표지 세 면 (메인의 책과 같은 짜임) ---------- */
const bookTitle=M=>M.t||STORIES[M.id].title;
function frontHTML(M){const s=STORIES[M.id];
  return `<div class="mb-cv"><h3 class="mb-cv-title">${esc(bookTitle(M))}</h3><i class="mb-cv-rule"></i><div class="mb-cv-icon">${markSVG(M.m,M.id)}</div><p class="mb-cv-by mb-mono">${M.a?'지은이 '+esc(M.a):''}</p></div>`}
function backHTML(M){
  return `<div class="mb-bk"><b class="mb-bt">${esc(bookTitle(M))}</b><span class="mb-ba mb-mono">${M.a?'지은이 '+esc(M.a):''}</span><div class="mb-bk-icon">${markSVG(M.m,M.id)}</div></div>`}
function spineHTML(M){return `<b class="mb-st">${esc(bookTitle(M))}</b><span class="mb-sa mb-mono">${esc(M.a||'')}</span><i class="mb-sg">${markSVG(M.m,M.id)}</i>`}

/* ---------- 덮인 책(입체) + 옆 꾸미기 판 ---------- */
const STARI='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3.5l2.5 5.2 5.7.8-4.1 4 1 5.6-5.1-2.7-5.1 2.7 1-5.6-4.1-4 5.7-.8z"/></svg>',STAMPI='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9.5 3.5h5v6.2c0 .8.5 1.5 1.2 1.8l2.3 1c.6.3 1 .9 1 1.6V16H5v-1.9c0-.7.4-1.3 1-1.6l2.3-1c.7-.3 1.2-1 1.2-1.8z"/><path d="M5 19.5h14"/></svg>';
/* 꾸미는 중에도 그리기·스티커·도장을 바로 바꿔요 */
const toolTabs=cur=>`<div class="mb-tabs" role="group" aria-label="꾸미기 도구 바꾸기">${[['draw',BRUSH,'그리기'],['stk',STARI,'스티커'],['stp',STAMPI,'도장']].map(([k,ic,l])=>`<button type="button" data-tab="${k}" aria-pressed="${k===cur}">${ic}<span>${l}</span></button>`).join('')}</div>`;
function buildCoverUI(sp){
  const M=sp._mb,id=M.id,shared=!!M.shared,canPost=!!SH()&&!shared;
  const fc=document.createElement('div');fc.className='flip-cover mb-flip';
  fc.innerHTML=`<div class="face front"><div class="mb-face" data-face="f"><div class="mb-front"></div><canvas class="mb-draw" data-face="f"></canvas><div class="mb-stp" data-face="f"></div><div class="mb-stk" data-face="f"></div></div><div class="shade"></div></div>
    <div class="face back"><div class="mb-backpage"></div>
      <div class="mb-face mb-backcover" data-face="b"><div class="mb-backin"></div><canvas class="mb-draw" data-face="b"></canvas><div class="mb-stp" data-face="b"></div><div class="mb-stk" data-face="b"></div></div>
      <div class="shade"></div></div>
    <div class="mb-side mb-spine"><div class="mb-face" data-face="s"><div class="mb-spinein"></div><canvas class="mb-draw" data-face="s"></canvas><div class="mb-stp" data-face="s"></div><div class="mb-stk" data-face="s"></div></div></div>
    <div class="mb-side mb-edge-r"></div><div class="mb-side mb-edge-t"></div><div class="mb-side mb-edge-b"></div>`;
  const ground=document.createElement('div');ground.className='mb-ground';
  const panel=document.createElement('div');panel.className='mb-panel';panel.setAttribute('role','group');panel.setAttribute('aria-label','표지 꾸미기');
  panel.innerHTML=shared
   ?`<h2 class="mb-ph">《${esc(M.t)}》</h2><p class="mb-pd">${M.a?'지은이 '+esc(M.a)+' · ':''}${SPIN_HINT}</p>
     <div class="mb-acts"><button class="mb-save" type="button">${SAVE}<span>이미지로 저장</span></button></div>
     <button class="mb-reopen" type="button">‹ 책 다시 펼치기</button>`
   :`<h2 class="mb-ph">내 책 표지 만들기</h2>
     <p class="mb-pd">${TURN_HINT}</p>
     <div class="mb-normal">
       <div class="mb-grp"><p class="mb-lab">표지 색</p><div class="mb-colors" role="group" aria-label="표지 색">${MB_COLORS.filter(c=>c!=='#c9651c'&&c!=='#b8c39f').map((c,k)=>`<button type="button" style="--sw:${c}" data-c="${c}" aria-label="표지 색 ${k+1}" aria-pressed="false"></button>`).join('')}<label class="mb-custom" title="다른 색 고르기"><input type="color" aria-label="다른 색 고르기" value="${M.c}"></label></div></div>
       <div class="mb-grp"><p class="mb-lab">표지 그림</p><div class="mb-marks" role="group" aria-label="표지 그림">${MARKS.map(([k,l])=>`<button type="button" data-m="${k}" aria-label="${l}" title="${l}" aria-pressed="false">${k==='story'?STORY_ICON[id]:MARK_SVG[k]}</button>`).join('')}</div></div>
       <label class="mb-field"><span class="mb-lab">책 제목</span><input class="mb-title" type="text" maxlength="16" spellcheck="false" autocomplete="off" enterkeyhint="next" placeholder="${esc(STORIES[id].title)}" value="${esc(M.t)}"></label>
       <label class="mb-field"><span class="mb-lab">지은이</span><input class="mb-author" type="text" maxlength="10" spellcheck="false" autocomplete="off" enterkeyhint="done" placeholder="이름" value="${esc(M.a)}"></label>
       <div class="mb-tools3" role="group" aria-label="꾸미기 도구"><button class="mb-drawbtn mb-tool" type="button">${BRUSH}<span>그리기</span></button><button class="mb-stkbtn mb-tool" type="button"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3.5l2.5 5.2 5.7.8-4.1 4 1 5.6-5.1-2.7-5.1 2.7 1-5.6-4.1-4 5.7-.8z"/></svg><span>스티커</span></button><button class="mb-stpbtn mb-tool" type="button"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9.5 3.5h5v6.2c0 .8.5 1.5 1.2 1.8l2.3 1c.6.3 1 .9 1 1.6V16H5v-1.9c0-.7.4-1.3 1-1.6l2.3-1c.7-.3 1.2-1 1.2-1.8z"/><path d="M5 19.5h14"/></svg><span>도장</span></button></div>
       <div class="mb-acts">${canPost?`<button class="mb-post" type="button">${SHELFI}<span>책장에 꽂기</span></button>`:''}<button class="mb-save${canPost?' sub':''}" type="button">${SAVE}<span>이미지로 저장</span></button></div>
       <button class="mb-reopen" type="button">‹ 책 다시 펼치기</button>
     </div>
     <div class="mb-drawtools">
       ${toolTabs('draw')}
       <p class="mb-lab">펜 색</p>
       <div class="mb-pens" role="group" aria-label="펜 색">${PENS.map((c,k)=>`<button type="button" aria-pressed="false" aria-label="펜 색 ${k+1}" style="--sw:${c}" data-pen="${c}"></button>`).join('')}</div>
       <p class="mb-lab">굵기</p>
       <input class="mb-size" type="range" min="2" max="20" value="6" aria-label="펜 굵기">
       <div class="mb-dtools"><button type="button" class="mb-eraser" aria-pressed="false">지우개</button><button type="button" class="mb-undo">되돌리기</button><button type="button" class="mb-clear">처음부터</button></div>
       <button class="mb-done" type="button">완료</button>
     </div>
     <div class="mb-stktools">
       ${toolTabs('stk')}
       <p class="mb-lab">스티커</p>
       <div class="mb-stks" role="group" aria-label="스티커">${STICKERS.filter(([,st])=>st===id||st==='all').map(([i,,l,src])=>`<button type="button" data-stk="${i}" aria-label="${l} 스티커 붙이기" title="${l}"><img src="${src}" alt="" draggable="false"></button>`).join('')}</div>
       <p class="mb-tip">끌어서 옮기기 · 파란 점: 크기·방향 · ×: 떼기</p>
       <div class="mb-dtools"><button type="button" class="mb-stk-clear">이 면 다 떼기</button></div>
       <button class="mb-done mb-stk-done" type="button">완료</button>
     </div>
     <div class="mb-stptools" style="--stink:${INKS[0][0]}">
       ${toolTabs('stp')}
       <p class="mb-lab">도장</p>
       <div class="mb-stps" role="group" aria-label="도장 고르기">${STAMPS.filter(([,st])=>st===id||st==='all').map(([i,,l,src],k)=>`<button type="button" data-stp="${i}" aria-pressed="${k?'false':'true'}" aria-label="${l} 도장" title="${l}" style="--m:${cssUrl(src)}"><i></i></button>`).join('')}</div>
       <p class="mb-lab">잉크</p>
       <div class="mb-inks" role="group" aria-label="잉크 색">${INKS.map(([c,l],k)=>`<button type="button" data-ink="${c}" aria-pressed="${k?'false':'true'}" aria-label="${l} 잉크" title="${l}" style="--sw:${c}"></button>`).join('')}</div>
       <p class="mb-lab">크기</p>
       <input class="mb-stp-size" type="range" min="140" max="620" value="320" aria-label="도장 크기">
       <p class="mb-tip">표지를 누르면 쿵! 찍혀요.</p>
       <div class="mb-dtools"><button type="button" class="mb-stp-undo">되돌리기</button><button type="button" class="mb-stp-clear">이 면 다 지우기</button></div>
       <button class="mb-done mb-stp-done" type="button">완료</button>
     </div>`;
  const tIn=panel.querySelector('.mb-title'),aIn=panel.querySelector('.mb-author');
  const ui={fc,ground,panel,tIn,aIn,postBtn:panel.querySelector('.mb-post'),rx:0,ry:0,face:'f',drawing:false,cv:{},cx:{}};
  fc.querySelectorAll('.mb-draw').forEach(c=>{ui.cv[c.dataset.face]=c;ui.cx[c.dataset.face]=c.getContext('2d')});
  // 책 넘김·방향키가 꾸미기를 방해하지 않게
  ['pointerdown','touchstart','mousedown'].forEach(ev=>panel.addEventListener(ev,e=>e.stopPropagation(),{passive:true}));
  panel.addEventListener('keydown',e=>{e.stopPropagation();if(e.key==='Enter'&&e.target===tIn){e.preventDefault();aIn.focus()}else if(e.key==='Enter'&&e.target===aIn){e.preventDefault();aIn.blur()}});
  const postState=()=>{const b=ui.postBtn;if(!b||!M.posted) return;const ch=mbSig(M)!==M.posted;b.disabled=!ch;b.classList.toggle('done',!ch);b.querySelector('span').textContent=ch?'책장에 꽂기':'책장에 꽂았어요'};
  const changed=()=>{mbSave(sp);postState()};
  /* 색·제목·그림이 바뀌면 세 면을 다시 그려요 */
  const sync=()=>{
    const ink=inkFor(M.c);
    fc.style.setProperty('--bg',M.c);fc.style.setProperty('--fg',ink);fc.style.setProperty('--cover',M.c);
    fc.querySelector('.mb-front').innerHTML=frontHTML(M);fc.querySelector('.mb-backin').innerHTML=backHTML(M);fc.querySelector('.mb-spinein').innerHTML=spineHTML(M);
    syncCredits(sp);
  };
  ui.sync=sync;
  if(tIn){tIn.addEventListener('input',()=>{M.t=tIn.value.trim();sync();changed()});aIn.addEventListener('input',()=>{M.a=aIn.value.trim();sync();changed()})}
  if(!shared){
    const cBtns=[...panel.querySelectorAll('.mb-colors button')],custom=panel.querySelector('.mb-custom'),cIn=custom.querySelector('input');
    const markColor=()=>{let hit=false;cBtns.forEach(b=>{const on=b.dataset.c===M.c;b.setAttribute('aria-pressed',String(on));hit=hit||on});custom.classList.toggle('on',!hit);custom.style.setProperty('--sw',M.c);if(!hit) cIn.value=M.c};
    const setColor=c=>{if(!okColor(c)) return;M.c=c.toLowerCase();markColor();sync();changed()};
    cBtns.forEach(b=>b.addEventListener('click',()=>setColor(b.dataset.c)));
    cIn.addEventListener('input',()=>setColor(cIn.value));
    const mBtns=[...panel.querySelectorAll('.mb-marks button')];
    const markMark=()=>mBtns.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.m===M.m)));
    mBtns.forEach(b=>b.addEventListener('click',()=>{M.m=b.dataset.m;markMark();sync();changed()}));
    markColor();markMark();
  }
  panel.querySelectorAll('.mb-views button').forEach(b=>b.addEventListener('click',()=>{const k=b.dataset.view;if(ui.drawing||ui.sticking||ui.stamping) setFace(k);else{ui.face=k;markFace();turnTo(ui,0,FACE_ANGLE[k],500)}}));
  panel.querySelector('.mb-save').addEventListener('click',e=>saveBook(sp,e.currentTarget));
  if(ui.postBtn) ui.postBtn.addEventListener('click',()=>postBook(sp,ui.postBtn));
  panel.querySelectorAll('.mb-reopen').forEach(b=>b.addEventListener('click',()=>reopenBook(sp)));

  /* 각 면의 그림 */
  const redraw=k=>{const c=ui.cv[k],x=ui.cx[k];if(!c.width) return;x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,c.width,c.height);paintStrokes(x,M.strokes[k],c.width,c.height,ui.wref(k))};
  ui.wref=k=>{const f=ui.cv.f;return k==='f'?f.width:(ui.cv[k].width/(ui.cv[k].clientWidth||1))*(f.clientWidth||1)};
  const fit=()=>FACES.forEach(k=>{const c=ui.cv[k],w=c.clientWidth,h=c.clientHeight;if(!w||!h) return;const r=Math.min(2,window.devicePixelRatio||1),W=Math.round(w*r),H=Math.round(h*r);if(c.width!==W||c.height!==H){c.width=W;c.height=H}redraw(k)});
  ui.fit=fit;
  try{const ro=new ResizeObserver(fit);FACES.forEach(k=>ro.observe(ui.cv[k]))}catch(e){}
  const markFace=()=>{fc.dataset.face=ui.face;panel.querySelectorAll('.mb-views button').forEach(b=>b.classList.toggle('on',b.dataset.view===ui.face))};
  const setFace=k=>{ui.face=k;markFace();turnTo(ui,0,FACE_ANGLE[k],420)};
  ui.markFace=markFace;
  if(!shared){
    const D={pen:null,size:6,erase:false,cleared:null};
    const pens=[...panel.querySelectorAll('.mb-pens button')],eraser=panel.querySelector('.mb-eraser'),size=panel.querySelector('.mb-size');
    /* 그리기 마우스 포인터: 펜 굵기만 한 동그라미 */
    const setCur=()=>{const fr=ui.cv.f.getBoundingClientRect();let d=Math.round(D.size/1000*(fr.width||300));d=Math.max(9,Math.min(90,d));const z=d+4,r=d/2;
      const col=D.erase?'#ffffff':(D.pen||'#2b2118');
      const svg=`<svg xmlns='http://www.w3.org/2000/svg' width='${z}' height='${z}'><circle cx='${z/2}' cy='${z/2}' r='${r}' fill='${D.erase?'none':col}' fill-opacity='.25' stroke='#ffffff' stroke-width='2.2'/><circle cx='${z/2}' cy='${z/2}' r='${r}' fill='none' stroke='${D.erase?'#555':col}' stroke-width='1.1'/></svg>`;
      const cur=`url("data:image/svg+xml,${encodeURIComponent(svg)}") ${Math.round(z/2)} ${Math.round(z/2)}, crosshair`;
      FACES.forEach(k=>{ui.cv[k].style.cursor=cur})};
    ui.setCur=setCur;
    const pickPen=c=>{D.pen=c;D.erase=false;eraser.setAttribute('aria-pressed','false');pens.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.pen===c)));setCur()};
    pickPen('#2b2118');
    pens.forEach(b=>b.addEventListener('click',()=>pickPen(b.dataset.pen)));
    size.addEventListener('input',()=>{D.size=+size.value;setCur()});
    addEventListener('resize',()=>{if(ui.drawing) setCur()});
    eraser.addEventListener('click',()=>{D.erase=!D.erase;eraser.setAttribute('aria-pressed',String(D.erase));pens.forEach(b=>b.setAttribute('aria-pressed',String(!D.erase&&b.dataset.pen===D.pen)));setCur()});
    panel.querySelector('.mb-undo').addEventListener('click',()=>{
      if(D.cleared){M.strokes[D.cleared.k]=D.cleared.s;D.cleared=null;redraw(ui.face);changed();return}
      const k=M.hist.pop();if(!k) return;M.strokes[k].pop();redraw(k);changed();
    });
    panel.querySelector('.mb-clear').addEventListener('click',()=>{const k=ui.face;if(!M.strokes[k].length) return;D.cleared={k,s:M.strokes[k]};M.strokes[k]=[];M.hist=M.hist.filter(h=>h!==k);redraw(k);changed()});
    const setDrawing=on=>{
      if(on&&ui.sticking) ui.setSticking(false);
      if(on&&ui.stamping) ui.setStamping(false);
      ui.drawing=on;fc.classList.toggle('mb-drawing',on);panel.classList.toggle('mb-drawing',on);
      if(on){try{document.activeElement&&document.activeElement.blur()}catch(e){}setFace(nearestFace(ui.ry));setTimeout(setCur,450)}
      requestAnimationFrame(()=>placePanel(ui));
    };
    ui.setDrawing=setDrawing;
    panel.querySelector('.mb-drawbtn').addEventListener('click',()=>setDrawing(true));
    panel.querySelector('.mb-done').addEventListener('click',()=>setDrawing(false));
    let cur=null,curK=null,rect=null,last=null;
    const ptOf=ev=>[Math.max(-50,Math.min(1050,Math.round((ev.clientX-rect.left)/rect.width*1000))),Math.max(-50,Math.min(1050,Math.round((ev.clientY-rect.top)/rect.height*1000)))];
    const seg=(a,b)=>{const c=ui.cv[curK],x=ui.cx[curK];x.save();x.lineCap='round';x.lineJoin='round';x.globalCompositeOperation=cur.c==='e'?'destination-out':'source-over';x.strokeStyle=cur.c==='e'?'#000':cur.c;x.lineWidth=Math.max(.5,cur.w/1000*ui.wref(curK));x.beginPath();x.moveTo(a[0]/1000*c.width,a[1]/1000*c.height);x.lineTo(b[0]/1000*c.width,b[1]/1000*c.height);x.stroke();x.restore()};
    FACES.forEach(k=>{
      const c=ui.cv[k];
      c.addEventListener('pointerdown',e=>{
        if(!ui.drawing||ui.face!==k||ui.anim||e.button>0) return;
        e.preventDefault();e.stopPropagation();try{c.setPointerCapture(e.pointerId)}catch(x){}
        rect=c.getBoundingClientRect();D.cleared=null;curK=k;
        const p=ptOf(e);cur={c:D.erase?'e':D.pen,w:Math.round(D.size*(D.erase?6:2.4)),p:[p[0],p[1]]};last=p;M.strokes[k].push(cur);M.hist.push(k);seg(p,p);
      });
      c.addEventListener('pointermove',e=>{
        if(!cur||curK!==k) return;e.preventDefault();
        const evs=e.getCoalescedEvents?e.getCoalescedEvents():[e];
        for(const ev of (evs.length?evs:[e])){const p=ptOf(ev);if(Math.abs(p[0]-last[0])+Math.abs(p[1]-last[1])<3) continue;seg(last,p);cur.p.push(p[0],p[1]);last=p}
      });
      const end=()=>{if(!cur||curK!==k) return;cur=null;redraw(k);changed()};
      c.addEventListener('pointerup',end);c.addEventListener('pointercancel',end);c.addEventListener('lostpointercapture',end);
    });
  }


  /* 도장 */
  ui.pl={};fc.querySelectorAll('.mb-stp').forEach(L=>ui.pl[L.dataset.face]=L);
  const stpEl=o=>{const S=STAMP_BY[o.i],c=document.createElement('canvas');c.className='mb-sp'+(o.c==='#fbf6ea'?' light':'');c.dataset.u=o.u;
    c.style.cssText=`left:${o.x/10}%;top:${o.y/10}%;width:${o.s/10}%;rotate:${o.r}deg`;c.setAttribute('aria-hidden','true');
    getImg(S.src).then(im=>{const k=inkify(im,o,420);c.width=k.width;c.height=k.height;c.getContext('2d').drawImage(k,0,0)}).catch(()=>{});return c};
  const drawStp=()=>FACES.forEach(k=>{const L=ui.pl[k];L.querySelectorAll('.mb-sp').forEach(e=>e.remove());M.p.filter(o=>o.f===k).forEach(o=>L.appendChild(stpEl(o)))});
  ui.drawStp=drawStp;
  drawStp();
  if(!shared){
    const T=panel.querySelector('.mb-stptools'),P={sel:STAMPS.find(([,st])=>st===id||st==='all')[0],ink:INKS[0][0],size:320};
    const stpBtns=[...T.querySelectorAll('[data-stp]')],inkBtns=[...T.querySelectorAll('[data-ink]')];
    stpBtns.forEach(b=>b.addEventListener('click',()=>{P.sel=b.dataset.stp;stpBtns.forEach(x=>x.setAttribute('aria-pressed',String(x===b)));ghostShape()}));
    inkBtns.forEach(b=>b.addEventListener('click',()=>{P.ink=b.dataset.ink;T.style.setProperty('--stink',P.ink);fc.style.setProperty('--stink',P.ink);inkBtns.forEach(x=>x.setAttribute('aria-pressed',String(x===b)))}));
    T.querySelector('.mb-stp-size').addEventListener('input',e=>{P.size=+e.target.value;ghostShape()});
    fc.style.setProperty('--stink',P.ink);
    const sizeFor=k=>k==='s'?Math.min(1000,Math.round(P.size*2.5)):P.size;
    /* 마우스를 따라다니는 흐린 도장 (어디에 찍힐지 보여 줘요) */
    const ghost=document.createElement('i');ghost.className='mb-stp-ghost';ghost.setAttribute('aria-hidden','true');
    const ghostShape=()=>{const S=STAMP_BY[P.sel];ghost.style.setProperty('--m',cssUrl(S.src));ghost.style.width=sizeFor(ui.face)/10+'%';ghost.style.aspectRatio=String(1/S.ar)};
    ghostShape();
    const setStamping=on=>{
      if(on&&ui.drawing) ui.setDrawing(false);
      if(on&&ui.sticking) ui.setSticking(false);
      ui.stamping=on;fc.classList.toggle('mb-stamping',on);panel.classList.toggle('mb-stamping',on);ghost.remove();
      if(on){try{document.activeElement&&document.activeElement.blur()}catch(e){}setFace(nearestFace(ui.ry))}
      requestAnimationFrame(()=>placePanel(ui));
    };
    ui.setStamping=setStamping;
    panel.querySelector('.mb-stpbtn').addEventListener('click',()=>setStamping(true));
    T.querySelector('.mb-stp-done').addEventListener('click',()=>setStamping(false));
    T.querySelector('.mb-stp-undo').addEventListener('click',()=>{const k=ui.face;for(let i=M.p.length-1;i>=0;i--){if(M.p[i].f===k){const u=M.p[i].u;M.p.splice(i,1);const e=ui.pl[k].querySelector(`.mb-sp[data-u="${u}"]`);if(e) e.remove();changed();return}}});
    T.querySelector('.mb-stp-clear').addEventListener('click',()=>{const k=ui.face;if(!M.p.some(o=>o.f===k)) return;M.p=M.p.filter(o=>o.f!==k);drawStp();changed()});
    const ptIn=(L,e)=>{const r=L.getBoundingClientRect();return [Math.round((e.clientX-r.left)/r.width*1000),Math.round((e.clientY-r.top)/r.height*1000)]};
    FACES.forEach(k=>{
      const L=ui.pl[k];
      L.addEventListener('pointermove',e=>{if(!ui.stamping||ui.face!==k||e.pointerType==='touch') return;if(ghost.parentNode!==L){ghostShape();L.appendChild(ghost)}const [x,y]=ptIn(L,e);ghost.style.left=x/10+'%';ghost.style.top=y/10+'%'});
      L.addEventListener('pointerleave',()=>ghost.remove());
      L.addEventListener('pointerdown',e=>{
        if(!ui.stamping||ui.face!==k||ui.anim||e.button>0) return;
        e.preventDefault();e.stopPropagation();
        if(M.p.length>=STP_MAX){say(`도장은 ${STP_MAX}번까지 찍을 수 있어요`);return}
        const [x,y]=ptIn(L,e),S=STAMP_BY[P.sel];
        const o=stpTag({i:P.sel,f:k,x:Math.max(0,Math.min(1000,x)),y:Math.max(0,Math.min(1000,y)),s:sizeFor(k),r:Math.round(Math.random()*14-7),c:P.ink,n:1+Math.floor(Math.random()*99999)});
        /* 누른 자리에 바로 콱 찍혀요 */
        M.p.push(o);const el=stpEl(o);L.insertBefore(el,ghost.parentNode===L?ghost:null);
        if(!reduced) el.animate([{opacity:.3,scale:1.06},{opacity:1,scale:1}],{duration:180,easing:'ease-out'});
        try{footstep(.35)}catch(err){}changed();
      });
    });
  }
  /* 스티커 */
  ui.sl={};fc.querySelectorAll('.mb-stk').forEach(L=>ui.sl[L.dataset.face]=L);ui.sel=0;
  const stkEl=o=>{const S=STICK_BY[o.i];return `<button type="button" class="mb-sk${o.u===ui.sel?' sel':''}" data-u="${o.u}" aria-label="${S.l} 스티커" style="left:${o.x/10}%;top:${o.y/10}%;width:${o.s/10}%;rotate:${o.r}deg"><img src="${S.src}" alt="" draggable="false"><span class="mb-sk-x" aria-hidden="true">×</span><span class="mb-sk-h" aria-hidden="true"></span></button>`};
  const stkR=()=>{const a=ui.sl.s.offsetWidth,b=ui.sl.f.offsetWidth;return a&&b?a/b:SPINE_R};
  const wrapEl=c=>`<i class="mb-skw" data-u="${c.o.u}" aria-hidden="true" style="left:${(c.x/10).toFixed(2)}%;top:${c.o.y/10}%;width:${(c.s/10).toFixed(2)}%;rotate:${c.o.r}deg"><img src="${STICK_BY[c.o.i].src}" alt="" draggable="false"></i>`;
  const drawStk=()=>{const r=stkR();FACES.forEach(k=>{ui.sl[k].innerHTML=stkWrap(M.k,k,r).map(c=>c.own?stkEl(c.o):wrapEl(c)).join('')})};
  /* 옮기는 스티커가 옆 면으로 넘어간 부분만 다시 그려요 */
  const wrapSync=o=>{const r=stkR();FACES.forEach(k=>{if(k===o.f) return;const L=ui.sl[k];L.querySelectorAll(`.mb-skw[data-u="${o.u}"]`).forEach(e=>e.remove());const c=stkWrap([o],k,r)[0];if(c) L.insertAdjacentHTML('beforeend',wrapEl(c))})};
  const place=(el,o)=>{el.style.left=o.x/10+'%';el.style.top=o.y/10+'%';el.style.width=o.s/10+'%';el.style.rotate=o.r+'deg'};
  const select=u=>{ui.sel=u;fc.querySelectorAll('.mb-sk').forEach(b=>b.classList.toggle('sel',+b.dataset.u===u))};
  ui.drawStk=drawStk;
  drawStk();
  if(!shared){
    const remove=u=>{M.k=M.k.filter(o=>o.u!==u);if(ui.sel===u) ui.sel=0;drawStk();changed()};
    const setSticking=on=>{
      if(on&&ui.drawing) ui.setDrawing(false);
      if(on&&ui.stamping) ui.setStamping(false);
      ui.sticking=on;fc.classList.toggle('mb-sticking',on);panel.classList.toggle('mb-sticking',on);
      if(on){try{document.activeElement&&document.activeElement.blur()}catch(e){}setFace(nearestFace(ui.ry))}else select(0);
      requestAnimationFrame(()=>placePanel(ui));
    };
    ui.setSticking=setSticking;
    panel.querySelector('.mb-stkbtn').addEventListener('click',()=>setSticking(true));
    panel.querySelector('.mb-stk-done').addEventListener('click',()=>setSticking(false));
    panel.querySelectorAll('[data-stk]').forEach(b=>b.addEventListener('click',()=>{
      if(M.k.length>=STK_MAX){say(`스티커는 ${STK_MAX}개까지 붙일 수 있어요`);return}
      const k=ui.face,n=M.k.filter(o=>o.f===k).length;
      const o=stkTag({i:b.dataset.stk,f:k,x:500+((n%5)-2)*55,y:470+((n%3)-1)*70,s:k==='s'?820:300,r:Math.round(Math.random()*16-8)});
      M.k.push(o);ui.sel=o.u;drawStk();changed();
      const el=ui.sl[k].querySelector(`[data-u="${o.u}"]`);if(el&&!reduced) el.animate([{scale:.4,opacity:0},{scale:1.12,opacity:1,offset:.7},{scale:1}],{duration:320,easing:'ease-out'});
    }));
    panel.querySelector('.mb-stk-clear').addEventListener('click',()=>{const k=ui.face;if(!M.k.some(o=>o.f===k)) return;M.k=M.k.filter(o=>o.f!==k);ui.sel=0;drawStk();changed()});
    let sd=null;
    FACES.forEach(k=>{
      const L=ui.sl[k];
      L.addEventListener('pointerdown',e=>{
        const b=e.target.closest('.mb-sk');if(!b||!ui.sticking||ui.face!==k||ui.anim||e.button>0) return;
        e.preventDefault();e.stopPropagation();
        const u=+b.dataset.u,o=M.k.find(x=>x.u===u);if(!o) return;
        if(e.target.closest('.mb-sk-x')){remove(u);return}
        M.k=M.k.filter(x=>x!==o);M.k.push(o);L.appendChild(b);select(u);wrapSync(o);   // 누른 스티커를 맨 위로
        const r=L.getBoundingClientRect(),cx=r.left+o.x/1000*r.width,cy=r.top+o.y/1000*r.height;
        sd={o,b,r,id:e.pointerId,turn:!!e.target.closest('.mb-sk-h'),x0:e.clientX,y0:e.clientY,ox:o.x,oy:o.y,os:o.s,or:o.r,cx,cy,
            d0:Math.max(4,Math.hypot(e.clientX-cx,e.clientY-cy)),a0:Math.atan2(e.clientY-cy,e.clientX-cx),moved:false};
        try{b.setPointerCapture(e.pointerId)}catch(x){}
        b.classList.add('held');
      });
    });
    addEventListener('pointermove',e=>{
      if(!sd||e.pointerId!==sd.id) return;e.preventDefault();
      const o=sd.o;sd.moved=true;
      if(sd.turn){
        o.s=clampN(sd.os*Math.hypot(e.clientX-sd.cx,e.clientY-sd.cy)/sd.d0,40,1000,o.s);
        let r=sd.or+(Math.atan2(e.clientY-sd.cy,e.clientX-sd.cx)-sd.a0)*180/Math.PI;r=((r+540)%360)-180;o.r=Math.round(r);
      }else{
        o.x=clampN(sd.ox+(e.clientX-sd.x0)/sd.r.width*1000,0,1000,o.x);o.y=clampN(sd.oy+(e.clientY-sd.y0)/sd.r.height*1000,30,970,o.y);
      }
      place(sd.b,o);wrapSync(o);
    },{passive:false});
    const sdEnd=()=>{if(!sd) return;sd.b.classList.remove('held');sd=null;changed()};
    addEventListener('pointerup',sdEnd);addEventListener('pointercancel',sdEnd);
    /* 스티커 밖을 누르면 고른 것을 놓아요 */
    reader.addEventListener('pointerdown',e=>{if(ui.sticking&&!e.target.closest('.mb-sk,.mb-panel')) select(0)},true);
    addEventListener('keydown',e=>{if(!ui.sticking||!ui.sel||!fc.isConnected) return;if(e.target&&/INPUT|TEXTAREA/.test(e.target.tagName)) return;
      if(e.key==='Delete'||e.key==='Backspace'){e.preventDefault();remove(ui.sel)}});
  }
  if(!shared) panel.querySelectorAll('[data-tab]').forEach(b=>b.addEventListener('click',()=>{
    if(b.getAttribute('aria-pressed')==='true') return;
    const t=b.dataset.tab;if(t==='draw') ui.setDrawing(true);else if(t==='stk') ui.setSticking(true);else ui.setStamping(true);
  }));
  sync();markFace();
  return ui;
}
const SPIN_HINT=matchMedia('(pointer:coarse)').matches?'책을 끌어서 360도 돌려 보세요.':'책을 끌어서 360도 돌려 보세요.';
const TURN_HINT=matchMedia('(pointer:coarse)').matches?'책 바깥쪽을 끌면 돌아가요.':'오른쪽 마우스로 책을 돌릴 수 있어요.';
const nearestFace=ry=>{const a=((ry%360)+360)%360;return a<45||a>=300?'f':a<135?'s':'b'};

/* 책 돌리기 */
function applyTurn(ui){ui.fc.style.transform=`rotateX(${ui.rx.toFixed(2)}deg) rotateY(${ui.ry.toFixed(2)}deg)`}
function turnTo(ui,rx,ry,dur){
  const r0=ui.rx,y0=ui.ry;let y1=ry;while(y1-y0>180) y1-=360;while(y0-y1>180) y1+=360;
  if(reduced||!dur){ui.rx=rx;ui.ry=y1;applyTurn(ui);return Promise.resolve()}
  ui.anim=(ui.anim||0)+1;const my=ui.anim,t0=performance.now(),ease=t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;
  return new Promise(res=>{const step=now=>{if(ui.anim!==my) return res();const t=Math.min(1,(now-t0)/dur),k=ease(t);ui.rx=r0+(rx-r0)*k;ui.ry=y0+(y1-y0)*k;applyTurn(ui);if(t<1) requestAnimationFrame(step);else{ui.anim=0;res()}};requestAnimationFrame(step)});
}
/* 덮인 책을 끌어서 돌려요 (그리는 중에는 그 면에 그림이 그려져요) */
let mbDrag=null;
function studioUI(){const sp=book.querySelector(':scope > .spread.fin');const M=sp&&sp._mb;return M&&M.studio?M.ui:null}
reader.addEventListener('pointerdown',e=>{
  const ui=studioUI();if(!ui||(e.button!==0&&e.button!==2)) return;
  if(e.target.closest('.mb-panel,.close,input,a,label')) return;
  const right=e.button===2;
  /* 왼쪽 버튼: 그리기·도장·스티커 / 오른쪽 버튼: 어디서든 책 돌리기 */
  if(!right&&e.target.closest('button')) return;
  if(!right&&ui.drawing&&e.target.classList.contains('mb-draw')&&e.target.dataset.face===ui.face) return;
  if(!right&&ui.stamping&&e.target.closest('.mb-stp')&&e.target.closest('.mb-stp').dataset.face===ui.face) return;
  e.stopPropagation();e.preventDefault();ui.anim=0;
  mbDrag={ui,x:e.clientX,y:e.clientY,rx:ui.rx,ry:ui.ry,id:e.pointerId};reader.classList.add('mb-grabbing');
},true);
addEventListener('pointermove',e=>{
  if(!mbDrag||e.pointerId!==mbDrag.id) return;const ui=mbDrag.ui;
  ui.ry=mbDrag.ry+(e.clientX-mbDrag.x)*.45;ui.rx=Math.max(-40,Math.min(40,mbDrag.rx-(e.clientY-mbDrag.y)*.3));applyTurn(ui);
  const k=nearestFace(ui.ry);if(k!==ui.face){ui.face=k;ui.markFace()}
});
const mbDragEnd=()=>{if(!mbDrag) return;const ui=mbDrag.ui;mbDrag=null;reader.classList.remove('mb-grabbing');if(ui.drawing||ui.sticking||ui.stamping) turnTo(ui,0,FACE_ANGLE[ui.face],380)};
addEventListener('pointerup',mbDragEnd);addEventListener('pointercancel',mbDragEnd);
/* 꾸미는 동안 오른쪽 버튼 메뉴는 뜨지 않게 */
reader.addEventListener('contextmenu',e=>{if(studioUI()&&!e.target.closest('input,textarea')) e.preventDefault()});

/* 꾸미기 판은 덮인 책 옆(오른쪽, 자리가 없으면 왼쪽)에 놓아요 */
const mbNarrow=()=>innerWidth<720&&innerHeight>innerWidth*1.15;
const mbSheetH=()=>Math.round(innerHeight*.5);
function placePanel(ui){
  if(!ui||!ui.panel.isConnected) return;
  if(mbNarrow()){const p=ui.panel,h=mbSheetH();p.classList.add('mb-sheet');p.style.left='8px';p.style.width=(innerWidth-16)+'px';p.style.maxHeight=h+'px';p.style.height=h+'px';p.style.top=(innerHeight-h-8)+'px';return}
  ui.panel.classList.remove('mb-sheet');ui.panel.style.width='';ui.panel.style.height='';
  const S=parseFloat(book.style.getPropertyValue('--mbScale'))||1;
  const fe=ui.fc.querySelector('.face.front'),f=fe.getBoundingClientRect(),w=fe.offsetWidth*S,h=fe.offsetHeight*S;
  // 덮인 책은 화면 가운데에서 --mbShift(×크기) 만큼 왼쪽에 있어요 (움직이는 중이어도 도착할 자리로 계산해요)
  const sh=(parseFloat(book.style.getPropertyValue('--mbShift'))||0)*S;
  const cxm=book.classList.contains('closed')?innerWidth/2-sh:f.left+f.width/2,half=Math.max(w,h)*.54;
  const p=ui.panel;p.style.maxHeight=(innerHeight-20)+'px';
  const pw=p.offsetWidth,ph=p.offsetHeight,gap=Math.max(16,w*.06);
  const y=Math.max(10,Math.min(innerHeight-ph-10,f.top+(f.height-ph)/2));
  const cl=reader.querySelector(':scope .close'),cr=cl&&cl.getBoundingClientRect();
  const hitsClose=x=>cr&&cr.width&&x<cr.right&&x+pw>cr.left&&y<cr.bottom&&y+ph>cr.top;
  let x=cxm+half+gap;
  if(x+pw>innerWidth-10||hitsClose(x)){const lx=cxm-half-gap-pw;if(lx>=10) x=lx;else x=Math.max(10,Math.min(x,innerWidth-pw-10))}
  p.style.left=Math.round(x)+'px';p.style.top=Math.round(y)+'px';
}
/* 꾸미기 판이 들어갈 자리만큼 책을 왼쪽으로 옮겨, 책과 판이 함께 가운데 오게 해요 */
function studioShift(ui){
  if(mbNarrow()){
    // 폰: 책은 위쪽 빈자리 가운데에 조금 크게, 꾸미기 판은 아래
    const fe=ui.fc.querySelector('.face.front'),fw=fe.offsetWidth||1,fh=fe.offsetHeight||1,h=mbSheetH(),top=64,avail=innerHeight-h-8-top-10;
    const sc=Math.max(1,Math.min(1.8,avail*.84/fh,(innerWidth-48)/fw));
    book.style.setProperty('--mbShift','0px');book.style.setProperty('--mbScale',sc.toFixed(3));
    book.style.setProperty('--mbShiftY',Math.round(innerHeight/2-(top+avail/2))+'px');return}
  /* 컴퓨터: 책이 너무 커 보이지 않게 조금 줄여요 (판과 함께 가운데) */
  const S=.84; book.style.removeProperty('--mbShiftY'); book.style.setProperty('--mbScale',String(S));
  const fe=ui.fc.querySelector('.face.front'),w=fe.offsetWidth*S,h=fe.offsetHeight*S;
  const left0=(innerWidth-w)/2,pw=ui.panel.offsetWidth||280,gap=Math.max(16,w*.06)+Math.max(w,h)*.54-w/2;
  const G=w+gap+pw,ideal=(innerWidth-G)/2;
  let sh=left0-Math.max(14,ideal);
  sh=Math.max(0,Math.min(Math.round(sh),Math.round(left0-14)));
  book.style.setProperty('--mbShift',(sh/S).toFixed(1)+'px');   /* scale 안쪽에서 옮기니 크기로 나눠요 */
}
addEventListener('resize',()=>{const ui=studioUI();if(ui){sizePanel(ui);studioShift(ui);placePanel(ui);ui.fit()}});
function sizePanel(ui){const em=parseFloat(getComputedStyle(book).fontSize)||16;ui.panel.style.fontSize=Math.max(13,Math.min(16.5,em*.92)).toFixed(1)+'px'}
let mbWash=null;
function wash(on){if(!mbWash){mbWash=document.createElement('div');mbWash.className='mb-wash';mbWash.setAttribute('aria-hidden','true')}if(!mbWash.isConnected) reader.insertBefore(mbWash,reader.firstChild);reader.classList.toggle('mb-white',on)}

/* 왼쪽 장이 넘어가며 바로 덮여요(처음 펼칠 때의 반대). 덮이는 동안 책이 가운데로 오고,
   다 덮이면 하얀 바탕에서 입체 책이 돼요 */
function closeToCover(sp){
  const M=sp._mb;if(!M||M.closed||state.busy||!sp.isConnected) return;
  state.busy=true;M.closed=true;
  try{cancelAnimationFrame(crRAF)}catch(e){}   // 끝 장 글이 흘러가는 걸 멈춰요: 덮이는 동안 글이 움직이지 않게
  const ui=M.ui||(M.ui=buildCoverUI(sp)),fc=ui.fc;
  ui.sync();
  const bp=fc.querySelector('.mb-backpage');bp.innerHTML='';
  const clone=sp.cloneNode(true);clone.classList.add('mb-static');clone.style.clipPath='';clone.style.visibility='';
  bp.appendChild(half(clone,'L'));
  fc.classList.remove('mb-studio');ui.rx=0;ui.ry=0;
  fc.style.transform='rotateY(-180deg)';
  book.appendChild(ui.ground);book.appendChild(fc);ui.fit();
  // 꾸미기 판이 놓일 자리를 미리 재 두고, 덮이는 책이 한 번에 그 자리로 미끄러져 가요 (가운데 갔다가 다시 옆으로 가지 않게)
  reader.appendChild(ui.panel);sizePanel(ui);studioShift(ui);
  // 왼쪽 판과 종이는 넘어가는 장과 함께 들려요: 그 자리에 빈 종이가 남지 않게 바로 치워요
  book.classList.add('snap','boardR');
  sp.style.clipPath='inset(0 0 0 50%)';
  requestAnimationFrame(()=>requestAnimationFrame(()=>book.classList.remove('snap')));
  reader.classList.add('mb-covermode');
  const D=reduced?1:860,E='cubic-bezier(.45,.05,.3,1)';
  const f=fc.animate([{transform:'rotateY(-180deg)'},{transform:'rotateY(0deg)'}],{duration:D,easing:E,fill:'forwards'});
  const bsh=fc.querySelector('.face.back .shade'),fsh=fc.querySelector('.face.front .shade');
  bsh.animate([{opacity:0},{opacity:.6}],{duration:D,fill:'forwards'});
  fsh.animate([{opacity:.6},{opacity:0}],{duration:D,fill:'forwards'});
  // 장이 넘어가는 동안 책이 가운데로 미끄러져 와요 (따로 기다리지 않아요)
  const slideAt=reduced?0:D*.38;
  setTimeout(()=>{if(fc.isConnected&&M.closed) book.classList.add('closed','mb-go')},slideAt);
  setTimeout(()=>{try{footstep(.2)}catch(e){}},D*.85);
  f.onfinish=()=>{
    fc.style.transform='rotateY(0deg)';f.cancel();bsh.getAnimations().forEach(a=>a.cancel());fsh.getAnimations().forEach(a=>a.cancel());
    sp.style.visibility='hidden';book.classList.add('closed','mb-go');
    const rest=reduced?0:90;
    setTimeout(()=>{
      if(!fc.isConnected) return;
      // 입체 책으로: 책등·뒤표지·종이 단면이 생기고, 살짝 돌아가며 옆모습을 보여 줘요
      if(!ui.panel.isConnected){reader.appendChild(ui.panel);sizePanel(ui)}
      studioShift(ui);
      book.classList.add('mb-studio');fc.classList.add('mb-studio');M.studio=true;applyTurn(ui);ui.fit();wash(true);
      turnTo(ui,-8,26,reduced?0:520);
      setTimeout(()=>{
        if(!fc.isConnected) return;
        placePanel(ui);ui.panel.classList.add('on');
        if(!M.shared&&!M.t&&ui.tIn&&!matchMedia('(pointer:coarse)').matches){try{ui.tIn.focus({preventScroll:true})}catch(e){}}
      },reduced?0:120);
    },rest);
  };
}
function reopenBook(sp){
  const M=sp._mb,ui=M&&M.ui;if(!ui||!M.closed||!ui.fc.isConnected||ui.reopening) return;
  ui.reopening=true;
  if(ui.setDrawing&&ui.drawing) ui.setDrawing(false);
  ui.panel.classList.remove('on');setTimeout(()=>ui.panel.remove(),300);
  wash(false);['--mbShift','--mbShiftY','--mbScale'].forEach(v=>book.style.removeProperty(v));
  turnTo(ui,0,0,reduced?0:600).then(()=>{
    const fc=ui.fc;
    fc.classList.remove('mb-studio');book.classList.remove('mb-studio');M.studio=false;ui.rx=0;ui.ry=0;fc.style.transform='rotateY(0deg)';
    book.classList.remove('closed','mb-go');
    sp.style.visibility='';
    const D=reduced?1:1000;
    const f=fc.animate([{transform:'rotateY(0deg)'},{transform:'rotateY(-180deg)'}],{duration:D,easing:'cubic-bezier(.45,.05,.3,1)',fill:'forwards',delay:reduced?0:250});
    fc.querySelector('.face.front .shade').animate([{opacity:0},{opacity:.6}],{duration:D,delay:reduced?0:250,fill:'forwards'});
    fc.querySelector('.face.back .shade').animate([{opacity:.6},{opacity:0}],{duration:D,delay:reduced?0:250,fill:'forwards'});
    f.onfinish=()=>{
      fc.remove();ui.ground.remove();f.cancel();fc.style.transform='';sp.style.clipPath='';
      fc.querySelectorAll('.shade').forEach(s=>s.getAnimations().forEach(a=>a.cancel()));
      book.classList.add('snap');book.classList.remove('boardR');requestAnimationFrame(()=>requestAnimationFrame(()=>book.classList.remove('snap')));
      reader.classList.remove('mb-covermode');M.closed=false;ui.reopening=false;state.busy=false;
      try{startCredits()}catch(e){}
    };
  });
}
/* 꾸미는 동안 방향키·스페이스로 책장이 넘어가지 않게 */
addEventListener('keydown',e=>{
  if(!reader.classList.contains('mb-covermode')) return;
  const t=e.target;if(t&&(t.tagName==='INPUT'||t.tagName==='TEXTAREA')) return;
  if(['ArrowLeft','ArrowRight','ArrowUp','ArrowDown',' ','Spacebar','PageUp','PageDown','Enter'].includes(e.key)&&!(t&&t.closest&&t.closest('.mb-panel'))) e.stopPropagation();
},true);
if(typeof closeBook==='function'){
  const mbPrevClose=closeBook;
  closeBook=function(){
    reader.classList.remove('mb-covermode','mb-grabbing','mb-white');book.classList.remove('mb-studio');['--mbShift','--mbShiftY','--mbScale'].forEach(v=>book.style.removeProperty(v));mbDrag=null;
    const p=reader.querySelector(':scope > .mb-panel');if(p) p.remove();
    const g=book.querySelector(':scope > .mb-ground');if(g) g.remove();
    return mbPrevClose.apply(this,arguments);
  };
}

/* =========================================================
   페이지마다: 해야 할 일이 있는 장에는 '건너뛰기',
   둘 중(셋 중) 하나를 고르는 장에는 '랜덤으로 고르기'
   ========================================================= */
const MB_OPTS={path:['candy','home'],act:['bread','side'],clue:['bell','map'],loot:['harp','hen'],cwPath:['cloud','castle'],jrPath:['greenhouse','treasure'],
  pgHide:['back','inside'],pgStop:['cap','pot'],pgEnd:['lock','soup']};
const MB_ONE={win:'open',pgWord:'text',cross:'boat'};   // 나머지 하나뿐인 일은 'yes'
const MB_DIRECT={clue:1};   // 끌거나 여러 번 눌러야 고르는 장: 고른 장면으로 바로 바꿔요
const DICE='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="3.5" width="17" height="17" rx="4"/><circle cx="8.5" cy="8.5" r="1.1" fill="currentColor"/><circle cx="15.5" cy="15.5" r="1.1" fill="currentColor"/><circle cx="12" cy="12" r="1.1" fill="currentColor"/><circle cx="15.5" cy="8.5" r="1.1" fill="currentColor"/><circle cx="8.5" cy="15.5" r="1.1" fill="currentColor"/></svg>';
const SKIPI='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 6l6 6-6 6"/><path d="M13 6l6 6-6 6"/></svg>';
function pageHelp(sp,p){
  if(!p.need&&!p.longanim) return;
  const chosen=p.need&&state.choice[p.need]!=null;
  const mine=[...sp.children].filter(e=>e.classList.contains('skipbtn'));
  mine.forEach(b=>{if(b.dataset.act==='skip') b.innerHTML=`<span>건너뛰기</span>${SKIPI}`});
  if(chosen) return;
  if(p.need&&MB_OPTS[p.need]){
    // 고르는 장: 원래 있던 '건너뛰기'(늘 같은 쪽을 골랐어요)는 '랜덤으로 고르기'로 바꿔요. 긴 장면 건너뛰기는 그대로 둬요
    mine.forEach(b=>{if(b.dataset.act==='skip'&&!p.longanim) b.remove()});
    sp.insertAdjacentHTML('beforeend',`<button class="skipbtn mb-rand" type="button" data-act="mbrand">${DICE}<span>랜덤으로 고르기</span></button>`);
  }else if(p.need&&!mine.length){
    sp.insertAdjacentHTML('beforeend',`<button class="skipbtn mb-skip" type="button" data-act="mbskip"><span>건너뛰기</span>${SKIPI}</button>`);
  }
  // 버튼이 둘이면 나란히
  const all=[...sp.children].filter(e=>e.classList.contains('skipbtn'));
  if(all.length>1){const w=document.createElement('div');w.className='mb-help';all.forEach(b=>w.appendChild(b));sp.appendChild(w)}
}
function mbDirect(k,v){
  try{sndTimers.forEach(clearTimeout);sndTimers=[]}catch(e){}
  state.choice[k]=v;
  const old=book.querySelector(':scope > .spread');old.replaceWith(render(state.page));pageShown();focusNav();
}
function optEl(sp,k,v){
  return sp.querySelector(`[data-choose="${k}:${v}"]`)||[...sp.querySelectorAll('[data-act][data-v],[data-act][data-path]')].find(e=>(e.dataset.v||e.dataset.path)===v&&(!e.dataset.key||e.dataset.key===k));
}
book.addEventListener('click',e=>{
  const a=e.target.closest('[data-act="mbrand"],[data-act="mbskip"]');if(!a) return;
  e.stopPropagation();e.preventDefault();
  const sp=book.querySelector(':scope > .spread'),p=pagesFor(state.story)[state.page];
  if(!sp||!sp.contains(a)||!p||!p.need||state.choice[p.need]!=null||state.busy) return;
  const k=p.need;
  if(a.dataset.act==='mbskip'){mbDirect(k,MB_ONE[k]||'yes');return}
  const opts=MB_OPTS[k],v=opts[Math.floor(Math.random()*opts.length)];
  a.classList.add('mb-rolling');
  setTimeout(()=>{
    if(state.choice[k]!=null||book.querySelector(':scope > .spread')!==sp) return;
    const el=MB_DIRECT[k]?null:optEl(sp,k,v);
    if(el&&!el.disabled){el.click();a.classList.remove('mb-rolling')}
    else mbDirect(k,v);
  },reduced?0:480);
},true);

/* ---------- 표지를 그림(캔버스)으로 옮기기: 저장 이미지에 쓰여요 ---------- */
const clear0=c=>!c||c==='transparent'||/rgba\([^)]*,\s*0\)$/.test(c);
function parseShadows(v){if(!v||v==='none') return [];return v.split(/,(?![^(]*\))/).map(s=>{s=s.trim();const inset=/\binset\b/.test(s);const col=(s.match(/rgba?\([^)]*\)|#[0-9a-f]{3,8}/i)||[''])[0];const nums=s.replace(col,'').replace('inset','').trim().split(/\s+/).map(parseFloat).filter(n=>!isNaN(n));return {inset,color:col,x:nums[0]||0,y:nums[1]||0,blur:nums[2]||0,spread:nums[3]||0}})}
function shapePath(x,b,r){x.beginPath();if(r==='o'){x.ellipse(b.x+b.w/2,b.y+b.h/2,Math.max(0,b.w/2),Math.max(0,b.h/2),0,0,Math.PI*2);return}const rr2=Math.max(0,Math.min(r,b.w/2,b.h/2));x.moveTo(b.x+rr2,b.y);x.arcTo(b.x+b.w,b.y,b.x+b.w,b.y+b.h,rr2);x.arcTo(b.x+b.w,b.y+b.h,b.x,b.y+b.h,rr2);x.arcTo(b.x,b.y+b.h,b.x,b.y,rr2);x.arcTo(b.x,b.y,b.x+b.w,b.y,rr2);x.closePath()}
function radiusOf(cs,b){const v=cs.borderTopRightRadius||'0';if(/%/.test(v)&&parseFloat(v)>=50) return 'o';return parseFloat(v)||0}
async function paintBox(x,cs,b){
  const r=radiusOf(cs,b),sh=parseShadows(cs.boxShadow);
  sh.forEach(s=>{if(!s.inset&&!s.blur&&s.spread>0&&!clear0(s.color)){x.fillStyle=s.color;const g={x:b.x-s.spread+s.x,y:b.y-s.spread+s.y,w:b.w+2*s.spread,h:b.h+2*s.spread};shapePath(x,g,r==='o'?'o':r+s.spread);x.fill()}});
  if(!clear0(cs.backgroundColor)){x.fillStyle=cs.backgroundColor;shapePath(x,b,r);x.fill()}
  const m=/url\(["']?([^"')]+)["']?\)/.exec(cs.backgroundImage||'');
  if(m){const im=await getImg(m[1]).catch(()=>null);if(im){x.save();shapePath(x,b,r);x.clip();const g=bgBox(cs,b.w,b.h,im.naturalWidth,im.naturalHeight);x.drawImage(im,b.x+g.x,b.y+g.y,g.w,g.h);x.restore()}}
  sh.forEach(s=>{if(s.inset&&!s.blur&&s.spread>0&&!clear0(s.color)){x.save();shapePath(x,b,r);x.clip();x.strokeStyle=s.color;x.lineWidth=s.spread*2;shapePath(x,b,r);x.stroke();x.restore()}});
  const bw=parseFloat(cs.borderTopWidth)||0;
  if(bw>0&&cs.borderTopStyle!=='none'&&!clear0(cs.borderTopColor)){x.strokeStyle=cs.borderTopColor;x.lineWidth=bw;shapePath(x,{x:b.x+bw/2,y:b.y+bw/2,w:b.w-bw,h:b.h-bw},r==='o'?'o':Math.max(0,r-bw/2));x.stroke()}
}
function pseudoBox(cs,b){const px=v=>(v==='auto'||v==null)?null:parseFloat(v);const L=px(cs.left),T=px(cs.top),Rr=px(cs.right),B=px(cs.bottom),W=px(cs.width),H=px(cs.height);
  const x0=L!=null?L:(Rr!=null&&W!=null?b.w-Rr-W:0),y0=T!=null?T:(B!=null&&H!=null?b.h-B-H:0);
  return {x:b.x+x0,y:b.y+y0,w:W!=null&&!isNaN(W)?W:b.w-x0-(Rr||0),h:H!=null&&!isNaN(H)?H:b.h-y0-(B||0)}}
async function rasterize(root,W,H,S){
  const cv=document.createElement('canvas');cv.width=Math.round(W*S);cv.height=Math.round(H*S);const x=cv.getContext('2d');x.scale(S,S);
  const R0=root.getBoundingClientRect();
  const boxOf=el=>{const r=el.getBoundingClientRect();return {x:r.left-R0.left,y:r.top-R0.top,w:r.width,h:r.height}};
  async function drawText(node,cs){
    const t=node.textContent;if(!t.trim()) return;
    // 여러 줄로 접힌 글(긴 제목)도 줄마다 제자리에 그려요
    const rg=document.createRange(),lines=[];let cur=null;
    for(let i=0;i<t.length;i++){
      rg.setStart(node,i);rg.setEnd(node,i+1);const r=rg.getClientRects()[0];
      if(!r||!r.width){if(cur&&t[i].trim()) cur.txt+=t[i];continue}
      if(!cur||Math.abs(r.top-cur.top)>r.height*.5){if(!t[i].trim()) continue;cur={top:r.top,left:r.left,h:r.height,txt:t[i]};lines.push(cur)}else cur.txt+=t[i];
    }
    if(!lines.length) return;
    const fs=parseFloat(cs.fontSize);x.font=`${cs.fontStyle} ${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;x.textAlign='left';x.textBaseline='alphabetic';
    const ls=parseFloat(cs.letterSpacing)||0;
    const put=(L,dx,dy)=>{const txt=L.txt.replace(/\s+$/,''),tx=L.left-R0.left,ty=L.top-R0.top+L.h/2+fs*.36;if(!ls){x.fillText(txt,tx+dx,ty+dy);return}let px=tx+dx;for(const ch of txt){x.fillText(ch,px,ty+dy);px+=x.measureText(ch).width+ls}};
    const ts=cs.textShadow&&cs.textShadow!=='none'?parseShadows(cs.textShadow)[0]:null;
    if(ts&&!clear0(ts.color)){x.fillStyle=ts.color;lines.forEach(L=>put(L,ts.x,ts.y))}
    x.fillStyle=cs.color;lines.forEach(L=>put(L,0,0));
  }
  async function walk(el,isRoot){
    const cs=getComputedStyle(el);if(cs.display==='none'||cs.visibility==='hidden') return;
    const op=isRoot?1:parseFloat(cs.opacity);if(op<.02) return;
    const b=boxOf(el);x.save();x.globalAlpha*=op;
    if(el.tagName==='IMG'){const im=el.complete&&el.naturalWidth?el:await getImg(el.currentSrc||el.src).catch(()=>null);
      if(im){let dx=b.x,dy=b.y,dw=b.w,dh=b.h;const fit=cs.objectFit;if(fit==='cover'||fit==='contain'){const s=(fit==='cover'?Math.max:Math.min)(b.w/im.naturalWidth,b.h/im.naturalHeight);dw=im.naturalWidth*s;dh=im.naturalHeight*s;dx=b.x+(b.w-dw)/2;dy=b.y+(b.h-dh)/2;x.save();x.beginPath();x.rect(b.x,b.y,b.w,b.h);x.clip()}
        if(flipped(cs)){x.save();x.translate(dx+dw,dy);x.scale(-1,1);x.drawImage(im,0,0,dw,dh);x.restore()}else x.drawImage(im,dx,dy,dw,dh);
        if(fit==='cover'||fit==='contain') x.restore()}
      x.restore();return}
    if(el.tagName.toLowerCase()==='svg'){
      const c=el.cloneNode(true);c.setAttribute('xmlns','http://www.w3.org/2000/svg');c.setAttribute('width',b.w);c.setAttribute('height',b.h);c.style.color=cs.color;
      const src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(new XMLSerializer().serializeToString(c).replace(/currentColor/g,cs.color));
      const im=await getImg(src).catch(()=>null);if(im) x.drawImage(im,b.x,b.y,b.w,b.h);
      x.restore();return}
    if(el.tagName==='CANVAS'){x.restore();return}
    await paintBox(x,cs,b);
    const bf=getComputedStyle(el,'::before');if(bf.content&&bf.content!=='none'&&bf.display!=='none') await paintBox(x,bf,pseudoBox(bf,b));
    const clip=cs.overflow==='hidden'&&!isRoot;if(clip){x.save();shapePath(x,b,radiusOf(cs,b));x.clip()}
    for(const n of el.childNodes){if(n.nodeType===3) await drawText(n,cs);else if(n.nodeType===1) await walk(n,false)}
    if(clip) x.restore();
    x.restore();
  }
  await walk(root,true);
  return cv;
}
/* 앞표지·뒤표지를 반듯하게 다시 그려 그림(캔버스)으로 만들어요 */
async function paintStamps(cv,list){
  if(!list.length) return;const x=cv.getContext('2d');x.setTransform(1,0,0,1,0,0);
  for(const o of list){let im;try{im=await getImg(STAMP_BY[o.i].src)}catch(e){continue}
    const w=o.s/1000*cv.width,c=inkify(im,o,Math.min(1400,w*1.2)),h=w*c.height/c.width;
    x.save();x.globalAlpha=o.c==='#fbf6ea'?.92:.94;
    x.translate(o.x/1000*cv.width,o.y/1000*cv.height);x.rotate(o.r*Math.PI/180);x.drawImage(c,-w/2,-h/2,w,h);x.restore()}
}
async function paintStickers(cv,list){
  if(!list.length) return;const x=cv.getContext('2d');x.setTransform(1,0,0,1,0,0);
  for(const o of list){let im;try{im=await getImg(STICK_BY[o.i].src)}catch(e){continue}
    const w=o.s/1000*cv.width,h=w*im.naturalHeight/im.naturalWidth;
    x.save();x.translate(o.x/1000*cv.width,o.y/1000*cv.height);x.rotate(o.r*Math.PI/180);
    x.shadowColor='rgba(40,25,10,.28)';x.shadowBlur=w*.035;x.shadowOffsetY=w*.018;x.drawImage(im,-w/2,-h/2,w,h);x.restore()}
}
async function faceCanvas(ui,k,M,S){
  const src=ui.fc.querySelector(k==='f'?'.face.front':'.face.back'),W=src.offsetWidth,H=src.offsetHeight;
  const em=parseFloat(getComputedStyle(book).fontSize)||16;
  return coverCanvas(k,M,S,W,H,em);
}
/* 표지 한 면을 그림(캔버스)으로: 화면에 책이 없어도 크기를 정해서 그려요 */
async function coverCanvas(k,M,S,W,H,em){
  const box=document.createElement('div');
  box.style.cssText=`position:fixed;left:0;top:0;width:${W}px;height:${H}px;font-size:${em}px;opacity:0;pointer-events:none;z-index:-1;--bg:${M.c};--fg:${inkFor(M.c)};--mbm:"Pretendard Variable","Pretendard",-apple-system,BlinkMacSystemFont,"Apple SD Gothic Neo","Noto Sans KR","Malgun Gothic",sans-serif;font-family:var(--font)`;
  box.innerHTML=k==='f'?frontHTML(M):k==='b'?backHTML(M):`<div class="mb-spine-r"><div class="mb-spinein">${spineHTML(M)}</div></div>`;
  box.className='mb-raster mb-flip';document.body.appendChild(box);
  await Promise.all([...box.querySelectorAll('img')].map(im=>im.decode?im.decode().catch(()=>{}):null));
  try{
    const cv=await rasterize(box,W,H,S);
    const st=M.strokes[k];if(st&&st.length){const oc=document.createElement('canvas');oc.width=cv.width;oc.height=cv.height;paintStrokes(oc.getContext('2d'),st,oc.width,oc.height,oc.height);const c2=cv.getContext('2d');c2.setTransform(1,0,0,1,0,0);c2.drawImage(oc,0,0)}
    await paintStamps(cv,(M.p||[]).filter(o=>o.f===k));
    await paintStickers(cv,stkWrap(M.k,k,3.4*em/H).map(c=>({i:c.o.i,x:c.x,y:c.o.y,s:c.s,r:c.o.r})));
    return cv;
  }finally{box.remove()}
}

/* ---------- 이미지로 저장 ---------- */
function rr(x,X,Y,W,H,r){x.beginPath();x.moveTo(X+r,Y);x.arcTo(X+W,Y,X+W,Y+H,r);x.arcTo(X+W,Y+H,X,Y+H,r);x.arcTo(X,Y+H,X,Y,r);x.arcTo(X,Y,X+W,Y,r);x.closePath()}
function archPath(x,L,T,W,H,rx,ry,rb){const R=L+W,B=T+H;rx=Math.min(rx,W/2);x.beginPath();x.moveTo(L,B-rb);x.lineTo(L,T+ry);
  x.ellipse(L+rx,T+ry,rx,ry,0,Math.PI,Math.PI*1.5);x.lineTo(R-rx,T);x.ellipse(R-rx,T+ry,rx,ry,0,Math.PI*1.5,Math.PI*2);
  x.lineTo(R,B-rb);x.arcTo(R,B,R-rb,B,rb);x.lineTo(L+rb,B);x.arcTo(L,B,L,B-rb,rb);x.closePath()}
function spaced(x,text,cx,y,sp){const ch=[...text];const w=ch.reduce((a,c)=>a+x.measureText(c).width,0)+sp*(ch.length-1);let px=cx-w/2;const al=x.textAlign;x.textAlign='left';ch.forEach(c=>{x.fillText(c,px,y);px+=x.measureText(c).width+sp});x.textAlign=al}
function wrap(x,text,maxW){const out=[];let line='';
  for(const tok of text.split(/\s+/).filter(Boolean)){const t=line?line+' '+tok:tok;
    if(x.measureText(t).width<=maxW){line=t;continue}
    if(line) out.push(line);
    if(x.measureText(tok).width<=maxW){line=tok;continue}
    line='';for(const c of tok){if(x.measureText(line+c).width>maxW){out.push(line);line=c}else line+=c}}
  if(line) out.push(line);return out}
const imgCache={};
function getImg(src){if(!imgCache[src]) imgCache[src]=new Promise((res,rej)=>{const im=new Image();im.decoding='async';im.onload=()=>res(im);im.onerror=rej;im.src=src});return imgCache[src]}
function effOpacity(el,stop){let o=1;for(let e=el;e&&e!==stop;e=e.parentElement){const cs=getComputedStyle(e);if(cs.display==='none'||cs.visibility==='hidden') return 0;o*=parseFloat(cs.opacity)}return o}
function flipped(cs){if(/^-1\b/.test(cs.scale||'')) return true;const m=cs.transform;if(m&&m.startsWith('matrix(')){return parseFloat(m.slice(7))<0}return false}
function bgBox(cs,ew,eh,iw,ih){
  const sz=cs.backgroundSize.split(' ');let bw,bh;
  if(sz[0]==='cover'||sz[0]==='contain'){const s=(sz[0]==='cover'?Math.max:Math.min)(ew/iw,eh/ih);bw=iw*s;bh=ih*s}
  else{const v=(t,ref)=>t==null||t==='auto'?null:t.endsWith('%')?parseFloat(t)/100*ref:parseFloat(t);
    bw=v(sz[0],ew);bh=v(sz[1],eh);if(bw==null&&bh==null){bw=iw;bh=ih}else if(bw==null)bw=bh*iw/ih;else if(bh==null)bh=bw*ih/iw}
  const ps=cs.backgroundPosition.split(' ');const p=(t,free)=>t.endsWith('%')?parseFloat(t)/100*free:parseFloat(t);
  return {x:p(ps[0]||'50%',ew-bw),y:p(ps[1]||'50%',eh-bh),w:bw,h:bh};
}
async function paintArt(x,win,art,X,Y,W,H){
  if(!win||!art) return;
  const WR=win.getBoundingClientRect(),k=W/WR.width,jobs=[];
  art.querySelectorAll('*').forEach(el=>{
    const o=effOpacity(el,art);if(o<.03) return;
    const cs=getComputedStyle(el),r=el.getBoundingClientRect();if(r.width<1||r.height<1) return;
    const box={x:X+(r.left-WR.left)*k,y:Y+(r.top-WR.top)*k,w:r.width*k,h:r.height*k};
    if(el.tagName==='IMG'){const src=el.currentSrc||el.src;if(src) jobs.push({type:'img',src,box,o,flip:flipped(cs),fit:cs.objectFit})}
    else{const m=/url\(["']?([^"')]+)["']?\)/.exec(cs.backgroundImage||'');if(m) jobs.push({type:'bg',src:m[1],box,o,flip:flipped(cs),cs:{backgroundSize:cs.backgroundSize,backgroundPosition:cs.backgroundPosition},mask:el.classList.contains('finpic'),ew:r.width,eh:r.height})}
  });
  const imgs=await Promise.all(jobs.map(j=>getImg(j.src).catch(()=>null)));
  x.save();
  jobs.forEach((j,n)=>{const im=imgs[n];if(!im) return;const b=j.box;
    const oc=document.createElement('canvas');oc.width=Math.max(1,Math.round(b.w));oc.height=Math.max(1,Math.round(b.h));const o=oc.getContext('2d');
    if(j.type==='img'){
      let dx=0,dy=0,dw=oc.width,dh=oc.height;
      if(j.fit==='contain'||j.fit==='cover'){const s=(j.fit==='cover'?Math.max:Math.min)(oc.width/im.naturalWidth,oc.height/im.naturalHeight);dw=im.naturalWidth*s;dh=im.naturalHeight*s;dx=(oc.width-dw)/2;dy=(oc.height-dh)/2}
      o.drawImage(im,dx,dy,dw,dh);
    }else{
      const g=bgBox(j.cs,j.ew,j.eh,im.naturalWidth,im.naturalHeight),s=oc.width/j.ew;
      o.drawImage(im,g.x*s,g.y*s,g.w*s,g.h*s);
      if(j.mask){o.globalCompositeOperation='destination-in';o.setTransform(oc.width/2,0,0,oc.height/2,oc.width/2,oc.height/2);
        const gr=o.createRadialGradient(0,0,0,0,0,1);gr.addColorStop(0,'#000');gr.addColorStop(.58,'#000');gr.addColorStop(1,'rgba(0,0,0,0)');o.fillStyle=gr;o.fillRect(-1,-1,2,2)}
    }
    x.globalAlpha=j.o;
    if(j.flip){x.save();x.translate(b.x+b.w,b.y);x.scale(-1,1);x.drawImage(oc,0,0,b.w,b.h);x.restore()}else x.drawImage(oc,b.x,b.y,b.w,b.h);
  });
  x.restore();
}

async function drawBook(sp,o){
  const SW=2400,SH=1500,ink='#3b2a1e',soft='#8a6a4a',paper='#fbf5e6';
  const BX=90,BY=80,BW=SW-180,BH=SH-170,PX=BX+30,PY=BY+24,PW=(BW-60)/2,PH=BH-48;
  const TW=PW*.74,TT=PY+PH*.1,TB=PY+PH*.86,CAP=TB-TT;
  const M=document.createElement('canvas').getContext('2d');
  // 첫 이야기 장 머리(제목·부제·지은이·장식) 높이
  const HEAD=62*.8+(o.sub?52:0)+(o.author?44:0)+40+30;
  // 글 크기를 고르며 장 나누기: 펼침면 수가 가장 적은 것 중 가장 큰 글씨
  function paginate(fs){
    M.font=`400 ${fs}px ${FONT}`;const lh=fs*1.8,gap=fs*.85,pages=[];let cur=[],used=HEAD;
    o.story.forEach(para=>{
      const ls=wrap(M,para,TW);
      if(cur.length){if(used+gap+lh<=CAP){used+=gap;cur.push(null)}else{pages.push(cur);cur=[];used=0}}
      ls.forEach(l=>{if(used+lh>CAP){pages.push(cur);cur=[];used=0}cur.push(l);used+=lh});
    });
    pages.push(cur);
    const list=[{k:'cover'},...pages.map((ls,i)=>({k:'text',ls,fs,lh,gap,first:i===0,num:i+1}))];
    if(list.length%2) list.push({k:'blank'});
    list.push({k:'colophon'},{k:'back'});
    return list;
  }
  let best=null;
  for(const fs of [28,27,26,25,24,23,22]){const l=paginate(fs);if(!best||l.length<best.length) best=l}
  const spreads=best.length/2,H=SH*spreads;
  const cv=document.createElement('canvas');cv.width=SW;cv.height=H;const x=cv.getContext('2d');
  x.fillStyle='#ece3d0';x.fillRect(0,0,SW,H);

  function spreadBase(oy){
    const vg=x.createRadialGradient(SW/2,oy+SH/2,SH*.35,SW/2,oy+SH/2,SH*1.05);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(70,50,25,.2)');x.fillStyle=vg;x.fillRect(0,oy,SW,SH);
    x.save();x.shadowColor='rgba(40,25,10,.38)';x.shadowBlur=60;x.shadowOffsetY=28;x.fillStyle=o.col;rr(x,BX,oy+BY,BW,BH,18);x.fill();x.restore();
    x.fillStyle='rgba(0,0,0,.12)';rr(x,BX,oy+BY,BW,BH,18);x.fill();x.fillStyle=o.col;rr(x,BX+3,oy+BY+3,BW-6,BH-6,16);x.fill();
    for(let n=6;n>=1;n--){x.fillStyle=n%2?'#dccfb3':'#f4ecda';rr(x,PX-n*2.5,oy+PY+n*3,PW*2+n*5,PH,8);x.fill()}
    x.fillStyle=paper;rr(x,PX,oy+PY,PW*2,PH,8);x.fill();
  }
  function gutter(oy){
    const gg=x.createLinearGradient(PX,0,PX+PW*2,0);
    [[0,'rgba(90,60,30,.10)'],[.04,'rgba(90,60,30,0)'],[.45,'rgba(90,60,30,0)'],[.494,'rgba(90,60,30,.16)'],[.5,'rgba(60,40,20,.30)'],[.506,'rgba(90,60,30,.12)'],[.55,'rgba(90,60,30,0)'],[.96,'rgba(90,60,30,0)'],[1,'rgba(90,60,30,.10)']].forEach(([a,c])=>gg.addColorStop(a,c));
    x.fillStyle=gg;rr(x,PX,oy+PY,PW*2,PH,8);x.fill();
  }
  function ornament(cx,y){x.fillStyle='#c9a46a';x.fillRect(cx-96,y,72,2.4);x.fillRect(cx+24,y,72,2.4);x.save();x.translate(cx,y+1.2);x.rotate(Math.PI/4);x.fillStyle='#c99a3c';x.fillRect(-6,-6,12,12);x.restore()}
  function pageNum(cx,oy,n){x.textAlign='center';x.fillStyle='rgba(138,106,74,.7)';x.font=`400 22px ${FONT}`;x.fillText(String(n),cx,oy+PY+PH-44)}

  function bookFace(cv,X,Y,tilt){
    const cw=Math.min(PW,PH)*.78,ch=cw*cv.height/cv.width,u=cw/36,CX=X+(PW-cw)/2,CY=Y+(PH-ch)/2-PH*.01;
    x.save();x.translate(CX+cw/2,CY+ch/2);x.rotate(tilt*Math.PI/180);x.translate(-cw/2,-ch/2);
    x.save();x.shadowColor='rgba(40,25,10,.42)';x.shadowBlur=u*2.4;x.shadowOffsetY=u*1.2;x.fillStyle='#dccdab';rr(x,u*.5,u*.6,cw,ch,u*.4);x.fill();x.restore();
    x.fillStyle='#efe5cf';rr(x,u*.25,u*.3,cw,ch,u*.4);x.fill();
    x.save();rr(x,0,0,cw,ch,u*.35);x.clip();x.drawImage(cv,0,0,cw,ch);x.restore();
    x.strokeStyle='rgba(0,0,0,.12)';x.lineWidth=u*.12;rr(x,0,0,cw,ch,u*.35);x.stroke();
    x.restore();
  }
  async function cover(X,Y){bookFace(o.front,X,Y,-1.2)}
  function backPage(X,Y){bookFace(o.back,X,Y,1);x.textAlign='center';x.fillStyle=soft;x.font=`400 22px ${FONT}`;spaced(x,'뒤표지',X+PW/2,Y+PH-56,8)}
  function blank(X,Y){x.textAlign='center';x.fillStyle='rgba(138,106,74,.5)';x.font=`400 24px ${FONT}`;spaced(x,'나만의 동화',X+PW/2,Y+PH/2,10)}
  function text(X,Y,pg){
    const cx=X+PW/2;let y=Y-PY+TT;
    if(pg.first){
      x.textAlign='center';x.fillStyle='#6b4122';let ts=62;x.font=`700 ${ts}px ${FONT}`;while(ts>36&&x.measureText(o.title).width>TW){ts-=2;x.font=`700 ${ts}px ${FONT}`}
      y+=62*.8;x.fillText(o.title,cx,y);x.fillStyle=soft;
      if(o.sub){y+=52;x.font=`400 22px ${FONT}`;spaced(x,o.sub,cx,y,7)}
      if(o.author){y+=44;x.font=`400 25px ${FONT}`;x.fillText(`지은이 ${o.author}`,cx,y)}
      y+=40;ornament(cx,y-10);y+=30;
    }
    x.textAlign='left';x.fillStyle=ink;x.font=`400 ${pg.fs}px ${FONT}`;
    pg.ls.forEach(l=>{if(l===null){y+=pg.gap;return}y+=pg.lh;x.fillText(l,cx-TW/2,y-pg.lh*.3)});
    pageNum(cx,Y-PY,pg.num);
  }
  function colophon(X,Y){
    const cx=X+PW/2;x.textAlign='center';
    x.fillStyle='#6b4122';x.font=`700 150px ${FONT}`;x.fillText('끝',cx,Y+PH*.42);
    ornament(cx,Y+PH*.42+60);
    const d=new Date(),date=`${d.getFullYear()}년 ${d.getMonth()+1}월 ${d.getDate()}일`;
    let y=Y+PH*.72;x.fillStyle=ink;x.font=`700 34px ${FONT}`;x.fillText(`《${o.title}》`,cx,y);
    x.fillStyle=soft;x.font=`400 24px ${FONT}`;
    if(o.author){y+=50;x.fillText(`지은이 ${o.author}`,cx,y)}
    y+=44;x.fillText(`${date}, 동화 만들기에서 만든 책`,cx,y);
  }
  for(let s=0;s<spreads;s++){
    const oy=s*SH;spreadBase(oy);
    for(let side=0;side<2;side++){
      const pg=best[s*2+side],X=PX+side*PW,Y=oy+PY;
      if(pg.k==='cover') await cover(X,Y);else if(pg.k==='text') text(X,Y,pg);else if(pg.k==='back') backPage(X,Y);else if(pg.k==='blank') blank(X,Y);else colophon(X,Y);
    }
    gutter(oy);
  }
  return cv;
}

async function saveBook(sp,btn){
  const M=sp._mb,ui=M&&M.ui;if(!ui||btn.disabled) return;btn.disabled=true;
  const s=STORIES[M.id];
  try{
    const o={
      title:M.t||s.title,author:M.a,col:M.c||s.cover||MB_COLORS[0],
      sub:((sp.querySelector('.credits .crsub')||{}).textContent||'').trim(),
      story:[...sp.querySelectorAll('.credits .crp')].map(p=>p.textContent.replace(/\s+/g,' ').trim()).filter(Boolean),
      strokes:M.strokes||[]
    };
    try{await Promise.all([document.fonts.load(`700 40px ${FONT}`,'가나다'),document.fonts.load(`400 40px ${FONT}`,'가나다')])}catch(e){}
    o.front=await faceCanvas(ui,'f',M,2.4);o.back=await faceCanvas(ui,'b',M,2.4);
    const cv=await drawBook(sp,o);
    const blob=await new Promise((res,rej)=>{try{cv.toBlob(b=>b?res(b):rej(new Error('blob')),'image/jpeg',.92)}catch(e){rej(e)}});
    const a=document.createElement('a');a.href=URL.createObjectURL(blob);
    a.download=(o.title.replace(/[\\/:*?"<>|]+/g,'').trim().slice(0,30)||'내 동화책')+'.jpg';
    document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),5000);
    say(`《${o.title}》 이미지를 저장했어요`);
  }catch(e){
    console.warn('mybook save',e);
    say(location.protocol==='file:'?'이미지 저장은 GitHub Pages 주소로 열었을 때 돼요':'저장하지 못했어요. 다시 눌러 주세요');
  }
  btn.disabled=false;
}
/* ---------- 책장에 꽂기 (모두가 쓴 책) ---------- */
/* 가운데 작은 알림 창: 제목·한 줄·단추들 */
function mbAsk(title,text,btns){
  const old=document.querySelector('.mb-ask');if(old) old.remove();
  const w=document.createElement('div');w.className='mb-ask';w.setAttribute('role','dialog');w.setAttribute('aria-modal','true');
  w.innerHTML=`<div class="mb-ask-card"><p class="mb-ask-t">${esc(title)}</p><p class="mb-ask-d">${esc(text)}</p><div class="mb-ask-b">${btns.map(([l],i)=>`<button type="button" class="${i?'sub':''}" data-i="${i}">${esc(l)}</button>`).join('')}</div></div>`;
  ['pointerdown','touchstart','mousedown','keydown'].forEach(ev=>w.addEventListener(ev,e=>e.stopPropagation()));
  w.addEventListener('click',e=>{const b=e.target.closest('button');if(!b&&e.target!==w) return;const f=b?btns[+b.dataset.i][1]:null;w.classList.add('out');setTimeout(()=>w.remove(),200);if(f) f()});
  document.body.appendChild(w);const first=w.querySelector('button');if(first) first.focus({preventScroll:true});
}
/* 책장에 꽂을 작은 표지 그림: 뒤표지 | 책등 | 앞표지 를 한 장으로 (메인에서 책을 돌려 볼 수 있게) */
async function shelfCovers(M,color){
  const em=12,F=432,Sw=Math.round(3.4*em),jpg=(c,max)=>{for(const q of [.82,.72,.62,.52]){const u=c.toDataURL('image/jpeg',q);if(u.length<=max) return u}return ''};
  const on=(w,draw)=>{const c=document.createElement('canvas');c.width=w;c.height=F;const x=c.getContext('2d');x.fillStyle=color;x.fillRect(0,0,w,F);draw(x);return c};
  const fv=await coverCanvas('f',M,1,F,F,em),sv=await coverCanvas('s',M,1,Sw,F,em),bv=await coverCanvas('b',M,1,F,F,em);
  const strip=on(F*2+Sw,x=>{x.drawImage(bv,0,0);x.drawImage(sv,F,0);x.drawImage(fv,F+Sw,0)});
  const one=on(F,x=>x.drawImage(fv,0,0));
  const front=jpg(one,120000);
  return {cover:jpg(strip,120000)||front,front};
}
async function postBook(sp,btn){
  const shelf=SH(),M=sp._mb,ui=M&&M.ui;if(!shelf||!ui||btn.disabled) return;
  if(!M.t){say('먼저 책 제목을 지어 주세요');ui.tIn.classList.remove('mb-shake');void ui.tIn.offsetWidth;ui.tIn.classList.add('mb-shake');ui.tIn.focus();return}
  if(!shelf.clean(M.t)||!shelf.clean(M.a)){say('제목이나 이름에 쓸 수 없는 말이 있어요');return}
  const color=okColor(M.c)?M.c.toLowerCase():MB_COLORS[0];
  let path=JSON.stringify(state.choice||{}); if(path.length>3000) path='{}';
  const lab=btn.querySelector('span');
  btn.disabled=true;btn.classList.add('busy');lab.textContent='꽂는 중…';
  try{
    const drawing=packDrawing(M);let lite=false,cover='',front='';
    try{({cover,front}=await shelfCovers(M,color))}catch(e){console.warn('shelf cover',e)}
    /* 저장소 규칙에 따라: 그림+겉표지 → 그림+앞표지 → 그림만 → 글만 순서로 꽂아 봐요 */
    const base={title:M.t,author:M.a,color,story:M.id,path};let err='';
    const tries=[{drawing,cover},{drawing,cover:front},{drawing,cover:''},{drawing:'',cover:''}].filter((t,i,a)=>a.findIndex(u=>u.drawing===t.drawing&&u.cover===t.cover)===i);
    let ok=false;
    for(let i=0;i<tries.length&&!ok;i++){
      try{await shelf.add({...base,...tries[i]});ok=true;lite=!!(drawing&&!tries[i].drawing);if(i>0) console.warn('shelf add: 앞선 시도 실패',err)}
      catch(e1){err=String(e1&&e1.message||e1);console.warn('shelf add 실패',i,err)}
    }
    if(!ok) throw new Error(err);
    M.posted=mbSig(M);btn.classList.remove('busy');btn.classList.add('done');lab.textContent='책장에 꽂았어요';
    mbAsk(lite?`책장에 꽂았어요! (꾸민 그림은 빠졌어요${err.match(/\d{3}/)?' · '+err.match(/\d{3}/)[0]:''})`:'책장에 꽂았어요!','메인으로 돌아갈까요?',[['메인으로',()=>{try{if(parent!==window&&parent.__backToMain){parent.__backToMain('shelf');return}}catch(e){}location.href='index.html#shelf'}],['계속 보기',null]]);
  }catch(e){
    console.warn('shelf add',e);btn.disabled=false;btn.classList.remove('busy');lab.textContent='책장에 꽂기';
    say('꽂지 못했어요. 다시 눌러 주세요');
  }
}
/* 남의 책을 읽는 동안 위에 '누구의 책'인지 보여 줘요 */
function ribbon(){
  let r=document.getElementById('mbRibbon');const b=sharedNow();
  if(!b){if(r) r.hidden=true;return}
  if(!r){r=document.createElement('div');r.id='mbRibbon';r.className='mb-ribbon';r.setAttribute('role','status');document.body.appendChild(r)}
  r.innerHTML=`<span>《${esc(b.title)}》</span><i>${b.author?'지은이 '+esc(b.author):'모두가 만든 책'}</i>`;r.hidden=false;
}
if(typeof pageShown==='function'){
  const mbPrevShown=pageShown;
  pageShown=function(){
    const out=mbPrevShown.apply(this,arguments);
    try{ribbon()}catch(e){}   /* 다른 사람 책은 끝나도 표지 보기로 저절로 넘어가지 않아요 */
    return out;
  };
}
window.__mybook={drawBook,closeToCover,reopenBook,ribbon,faceCanvas,turnTo,packDrawing,pageHelp};
})();

/* ===== hg-fit-js ===== */
/* 왼쪽 끝을 기준으로 놓는 그림(요정 장면, 남매 나란히)은 왼쪽에 넓어진 만큼 당겨요 */
(()=>{
const LEFT={"img/1683578933d4.webp": 0.0825, "img/abc4929f6b0f.webp": 0.0047, "img/4c890104d135.webp": 0.0613, "img/3aaaefb24613.webp": 0.029, "img/fe042530f9e9.webp": 0.0094, "img/625740c5081e.webp": 0.055, "img/8245fd2b4a47.webp": 0.0653, "img/4cf88bd0860e.webp": 0.029, "img/706a4670df00.webp": 0.0471, "img/22d2c6dfd08b.webp": 0.0781};
const fix=im=>{const f=LEFT[im.getAttribute('src')];if(f==null) return;const w=im.offsetWidth;im.style.marginLeft=w?(-f*w).toFixed(1)+'px':''};
let ro=null;try{ro=new ResizeObserver(es=>es.forEach(e=>fix(e.target)))}catch(e){}
const scan=root=>root.querySelectorAll('img').forEach(im=>{if(LEFT[im.getAttribute('src')]!=null&&!im._hgfit){im._hgfit=1;if(ro) ro.observe(im);else fix(im)}});
new MutationObserver(ms=>ms.forEach(m=>m.addedNodes.forEach(n=>{if(n.nodeType===1) scan(n)}))).observe(document.body,{childList:true,subtree:true});
scan(document.body);
})();

/* ===== phone-skip ===== */
(function(){
  const mq=matchMedia('(max-width:720px) and (orientation:portrait)');
  const bar=document.createElement('div');bar.className='ph-skip';bar.hidden=true;reader.appendChild(bar);
  let raf=0,sig='';
  const sync=()=>{raf=0;
    const sp=book.querySelector(':scope > .spread');
    const on=mq.matches&&sp&&!reader.hidden&&!document.documentElement.classList.contains('read-only')&&!reader.classList.contains('mb-covermode');
    const btns=on?[...sp.querySelectorAll('.skipbtn')].filter(b=>getComputedStyle(b).display!=='none'):[];
    const s2=btns.map(b=>b.dataset.act+b.textContent).join('|');
    if(s2!==sig){sig=s2;bar.innerHTML='';btns.forEach(b=>{const c=document.createElement('button');c.type='button';c.className='ph-skipbtn';c.innerHTML=b.innerHTML;c.addEventListener('click',()=>{if(b.isConnected) b.click();kick()});bar.appendChild(c)})}
    bar.hidden=!btns.length;
    if(btns.length){const r=sp.getBoundingClientRect();bar.style.top=Math.round(r.bottom+18)+'px'}
  };
  const kick=()=>{if(!raf) raf=requestAnimationFrame(sync)};
  new MutationObserver(kick).observe(book,{childList:true,subtree:true,attributes:true,attributeFilter:['class','data-pick','style']});
  new MutationObserver(kick).observe(reader,{attributes:true,attributeFilter:['class','hidden']});
  try{mq.addEventListener('change',kick)}catch(e){mq.addListener(kick)}
  addEventListener('resize',kick);
})();

/* ===== jack-easy ===== */
/* 잭: 알은 몇 초 뒤 저절로, 도끼질은 화살표 없이 잭을 눌러서 */
(function(){
  const T=(ill,ms,f)=>sndTimers.push(setTimeout(()=>{ if(ill.isConnected) f() },ms));
  function autoEgg(ill){
    const a=ill.querySelector('.k8hen'); if(!a||state.choice.egg||ill._autoEgg) return; ill._autoEgg=1;
    T(ill,4600,()=>{ if(state.choice.egg) return; a._busy=true; a.dataset.f=1; try{ miniDing(.1) }catch(e){}
      T(ill,520,()=>{ a.dataset.f=2; try{ const r=jPct(ill,a,.35,.75); jFly(ill,'k8egg',r,jPct(ill,ill.querySelector('.k8basket'),.5,.35),{w:2.6,ms:800,end:.8,arc:8}) }catch(e){} });
      T(ill,1500,()=>{ a.dataset.f=0; const bk=ill.querySelector('.k8basket'); if(bk) bk.src=AIMG.basket1; applyChoice('egg','yes',null,300) }) });
  }
  new MutationObserver(()=>{ const ill=book.querySelector(':scope > .spread .ill'); if(ill&&ill.querySelector('.k8hen')) autoEgg(ill) }).observe(book,{childList:true});
  /* 도끼질: 잭을 한 번 누를 때마다 두 번씩 쿵! (세 번 누르면 쓰러져요) */
  const P0=k12Press;
  k12Press=function(ill,key){ if(key) return; const k=ill&&ill.querySelector('.k12'); if(k&&!k._busy&&!state.choice.chop){ const h=+k.dataset.hits||0; if(h<4) k.dataset.hits=h+2 } return P0(ill,null) };   /* 두 번 치면 넘어가요 */
  book.addEventListener('click',e=>{ const ill=e.target.closest('.ill'); if(!ill||!ill.querySelector('.k12')||state.choice.chop) return;
    if(e.target.closest('.k12st,.k12chips,.kf')){ e.stopPropagation(); k12Press(ill,null) } },true);
})();

/* ===== read-only ===== */
/* 모두가 쓴 책에서 꺼낸 남의 책: 그 사람이 고른 길 그대로, 넘기면서 읽기만 해요 (고르거나 바꿀 수 없어요) */
(function(){
  const OPTS={path:'candy',act:'bread',clue:'bell',cross:'boat',loot:'hen',cwPath:'castle',jrPath:'treasure',pgHide:'back',pgWord:'text',pgStop:'cap',pgEnd:'lock',win:'open'};
  const isRO=()=>document.documentElement.classList.contains('read-only');
  /* 올린 뒤에 새 장면이 생겼으면 그 장은 정해 둔 쪽으로 채워 끝까지 넘어가게 해요 */
  window.__readOnly=function(id,ch){
    ch=Object.assign({},ch||{});const keep=state.choice;
    for(let n=0;n<60;n++){state.choice=ch;const P=pagesFor(id);const p=P.find(q=>q&&q.need&&ch[q.need]==null);if(!p) break;ch[p.need]=OPTS[p.need]||'yes'}
    state.choice=keep;document.documentElement.classList.add('read-only');return ch;
  };
  const F=forgetAfter;forgetAfter=function(){if(isRO()) return;return F.apply(this,arguments)};
  const A=applyChoice;applyChoice=function(){if(isRO()) return;return A.apply(this,arguments)};
  const I=armIdle;armIdle=function(){if(isRO()) return;return I.apply(this,arguments)};
  /* 처음부터 다시 읽기: 고른 길은 그대로 두고 첫 장으로 */
  book.addEventListener('click',e=>{if(!isRO()) return;const a=e.target.closest('[data-act="restart"]');if(!a) return;e.stopPropagation();e.preventDefault();if(typeof go==='function') go(0)},true);
  /* 그림 속을 눌러도 아무 일도 일어나지 않게 (장 넘기기는 그대로) */
  book.addEventListener('keydown',e=>{if(!isRO()) return;if(e.target.closest&&e.target.closest('.ill')&&(e.key==='Enter'||e.key===' ')){e.preventDefault();e.stopPropagation()}},true);
  addEventListener('keydown',e=>{if(isRO()&&['ArrowUp','ArrowDown'].includes(e.key)&&!(e.target&&e.target.closest&&e.target.closest('.mb-panel'))) e.stopPropagation()},true);
})();

/* ===== from-main ===== */
/* 메인(index.html)에서 열렸을 때만 동작해요. 기존 동화 내용은 그대로예요.
   tales.html?story=hansel 처럼 열면 책장·표지를 거치지 않고 그 책의 첫 장이 바로 펼쳐지고,
   책을 덮으면 메인으로 돌아가요. (메인에서 이미 책이 펼쳐지는 장면을 보여 줬으니까요) */
(()=>{
  const id=new URLSearchParams(location.search).get('story');
  if(!id||!STORIES[id]){ location.replace('index.html'); return }
  const home=()=>{ try{ if(parent!==window&&parent.__backToMain){ parent.__backToMain(); return } }catch(e){} location.href='index.html' };
  const baseClose=closeBook;
  closeBook=function(){ baseClose.apply(this,arguments); setTimeout(home,reduced?0:420) };
  /* openStory 의 '책이 펼쳐지는 장면'만 빼고 같은 상태로 만들어요 */
  const openDirect=(choices)=>{
    if(state.busy) return;
    state.story=id; state.page=0; state.choice=choices||{};
    book.style.setProperty('--cover',STORIES[id].cover);
    book.innerHTML=''; book.classList.remove('closed','boardR');
    book.appendChild(render(0));
    reader.hidden=false; dots(); void reader.offsetWidth;
    requestAnimationFrame(()=>{ reader.classList.add('on'); focusNav() });
  };
  /* 모두의 책장에서 꺼낸 책(?book=…)이면 그 사람이 고른 길 그대로 펼쳐요 */
  const bookId=new URLSearchParams(location.search).get('book');
  const start=()=>{
    if(!bookId||!window.ModuShelf||!ModuShelf.on){ openDirect(); return }
    ModuShelf.get(bookId).then(b=>{
      let ch={}; if(b&&b.story===id){ try{ ch=JSON.parse(b.path)||{} }catch(e){ ch={} } ch=window.__readOnly(id,ch); b.path=JSON.stringify(ch); window.SHARED_BOOK=b }
      openDirect(ch); try{ window.__mybook&&__mybook.ribbon() }catch(e){}
    }).catch(()=>openDirect());
  };
  const go=()=>requestAnimationFrame(()=>requestAnimationFrame(start));
  if(document.readyState==='loading') addEventListener('DOMContentLoaded',go); else go();
})();

/* ===== choice-hint ===== */
(function(){
  /* 고르는 장 + 무언가 해야 넘어가는 장 모두: 한동안 가만히 있으면 할 일을 알려 줘요 (새싹이 저절로 자라는 장처럼 저절로 끝나는 장은 빼요) */
  const blown=sp=>{const e=sp.querySelector('.pg-escape');return !!(e&&e.classList.contains('blown'))};
  const H={
    /* 헨젤과 그레텔 */
    path:'사탕 길과 발자국 길 중에 골라 주세요',act:'빵과 옆방 문 중에 골라 주세요',
    win:'덧창을 옆으로 끌어 열어 주세요',out:'창틀의 그레텔을 아래로 끌어 내려 주세요',
    push:'그레텔을 오른쪽으로 끌어 할머니를 밀어 주세요',free:'열쇠를 헨젤이 갇힌 우리로 끌어다 놓아 주세요',
    clue:'지도를 옆으로 끌어 펼치거나, 종을 좌우로 흔들어 주세요',fairy:'종을 좌우로 흔들어 요정을 불러 주세요',
    follow:'반짝이는 빛을 차례로 눌러 요정을 따라가 주세요',cart:'수레를 오른쪽으로 끌어 밀어 주세요',
    home:'멀리 보이는 오두막을 눌러 주세요',enter:'오두막 문을 눌러 두드려 주세요',
    cross:'아이들을 한 명씩 배로 끌어다 태워 주세요',row:'배를 왼쪽으로 끌었다 놓으며 노를 저어 주세요',
    /* 잭과 콩나무 */
    trade:'할아버지 손의 콩을 잭에게 끌어다 주세요',plant:'모종삽, 콩, 물뿌리개를 차례로 밭에 끌어다 주세요',
    climb:'잭을 위로 끌어 콩나무를 올라가 주세요',cwPath:'성문과 새 중에 골라 주세요',
    cwBridge:'구름 조각을 끊긴 길의 빈자리로 끌어다 놓아 주세요',cwSeeds:'바람에 걸린 씨앗을 눌러 하나씩 꺼내 주세요',
    cwRide:'구름새를 눌러 집으로 날아가 주세요',cwPlant:'씨앗을 눌러 밭에 심어 주세요',
    hide:'나무 상자를 눌러 잭을 숨겨 주세요',egg:'암탉을 눌러 황금알을 받아 주세요',
    jrPath:'보물과 거인 중에 골라 주세요',ghEnter:'문을 눌러 온실로 들어가 주세요',
    ghWater:'나무 조각을 끊긴 물길에 끼우고 밸브를 돌려 주세요',ghBloom:'콩나무를 눌러 돌봐 주세요',
    ghGift:'잘 익은 콩깍지를 눌러 따 주세요',ghShare:'바구니의 콩을 사람들에게 나눠 주세요',
    loot:'암탉과 하프 중에 골라 주세요',escape:'잭을 눌러 문 쪽으로 도망가게 해 주세요',
    descend:'잭을 아래로 끌어 콩나무를 내려가 주세요',chop:'도끼를 눌러 콩나무 밑동을 내리쳐 주세요',
    /* 아기 돼지 삼형제 */
    pgBuild:'짚단을 지붕 빈자리로 끌어 얹어 주세요',pgWoodBuild:'나무 지붕 조각을 집 위에 끼워 주세요',
    pgBrickBuild:'벽돌을 빈자리에 끼워 주세요',
    pgEscapeStraw:sp=>blown(sp)?'첫째를 눌러 오른쪽으로 달아나게 해 주세요':'늑대를 눌러 바람을 불어 주세요',
    pgHide:'문과 샛길 중에 골라 주세요',
    pgEscapeWood:sp=>blown(sp)?'둘째를 눌러 오른쪽으로 달아나게 해 주세요':'늑대를 눌러 바람을 불어 주세요',
    pgBrickDoor:'삼형제가 다 들어가면 문을 눌러 닫아 주세요',pgBolt:'빗장을 오른쪽으로 밀어 문을 잠가 주세요',
    pgWord:'늑대를 눌러 바람을 불어 보세요',pgStop:'굴뚝 덮개와 솥 중에 골라 주세요',pgEnd:'문과 창문 중에 골라 주세요'};
  /* 처음에 긴 장면이 먼저 나오는 장은 조금 더 기다렸다가 알려 줘요 */
  const WAIT={act:7000,push:6500,egg:6000,pgEscapeStraw:4500,pgEscapeWood:4500,pgWord:4500};
  let tm=0;
  const cur=()=>{try{return pagesFor(state.story)[state.page]}catch(e){return null}};
  const open=p=>p&&p.need&&H[p.need]&&state.choice[p.need]==null;
  function hide(){const e=book.querySelector('.choice-hint');if(e){e.classList.add('out');setTimeout(()=>e.remove(),260)}}
  function arm(){clearTimeout(tm);const p=cur();if(!open(p)) return;const pg=state.page;
    tm=setTimeout(()=>{const q=cur(),sp=book.querySelector(':scope > .spread');if(state.page!==pg||!open(q)||!sp||sp.querySelector('.choice-hint')) return;
      /* 방금 무언가를 골라서 장면이 움직이는 중이면 알림 대신 조금 더 기다려요 */
      if(Date.now()-acted<6000||sp.querySelector('.pg-scene.picked')){arm();return}
      const t=typeof H[q.need]==='function'?H[q.need](sp):H[q.need];if(!t) return;
      sp.insertAdjacentHTML('beforeend',`<span class="choice-hint" role="status">${t}</span>`);
      /* 흰 상자 없이 글씨만: 그 장의 이야기 글과 같은 색·그림자로 (어두운 숲엔 밝은 글씨, 밝은 장면엔 어두운 글씨) */
      const sen=sp.querySelector('.sen'),h=sp.querySelector('.choice-hint');if(sen&&h){const cs=getComputedStyle(sen);h.style.color=cs.color;h.style.textShadow=cs.textShadow}},WAIT[p.need]||3000)}
  const prev=pageShown;pageShown=function(){const r=prev.apply(this,arguments);hide();arm();return r};
  /* 뭔가 누르면 알림은 사라지고, 다시 3초 동안 못 고르면 또 알려 줘요 */
  let acted=0; book.addEventListener('pointerdown',e=>{if(e.target.closest&&e.target.closest('[data-act]'))acted=Date.now();hide();arm()},true);
  const ac=applyChoice;applyChoice=function(){clearTimeout(tm);hide();return ac.apply(this,arguments)};
  /* 장이 바뀌면(책 펼치기 포함) 다시 3초를 세요 */
  new MutationObserver(()=>{hide();arm()}).observe(book,{childList:true});
  if(document.readyState==='complete') arm(); else addEventListener('load',arm);
})();

/* ===== prefetch-js ===== */
/* 다음 두 장에 나올 그림을 쉬는 틈에 미리 받아 둬요: 장을 넘길 때 그림이 늦게 뜨지 않게 */
(function(){
  const got=new Set(),idle=window.requestIdleCallback||(f=>setTimeout(f,250));
  const RX=/(?:src="|url\(\s*['"]?)(img\/[\w.-]+\.(?:webp|png|jpg))/g;
  function srcsOf(p){const out=[];try{if(p.img&&IMG[p.img]) out.push(IMG[p.img]);if(p.kind!=='fin'&&typeof p.fx==='function'){const h=String(p.fx()||'');let m;RX.lastIndex=0;while((m=RX.exec(h))) out.push(m[1])}}catch(e){}return out}
  function warm(){try{const P=pagesFor(state.story)||[];for(let k=1;k<=2;k++){const p=P[state.page+k];if(!p) break;srcsOf(p).forEach(u=>{if(got.has(u)) return;got.add(u);const im=new Image();im.decoding='async';im.src=u})}}catch(e){}}
  const prev=pageShown;
  pageShown=function(){const r=prev.apply(this,arguments);idle(warm,{timeout:1500});return r};
  if(document.readyState==='complete') setTimeout(warm,900); else addEventListener('load',()=>setTimeout(warm,900));
})();

/* ===== hansel-sub ===== */
/* 헨젤과 그레텔 끝 장: '내가 고른 이야기' 대신, 고른 길에 맞는 한 줄 (다른 두 동화처럼) */
(function(){const R=render;render=function(i){const sp=R.apply(this,arguments);
  try{const p=pagesFor(state.story)[i];if(state.story==='hansel'&&p&&p.kind==='fin'){const C=state.choice,sub=sp.querySelector('.crsub');
    if(sub) sub.textContent=C.path==='candy'?(C.act==='side'?'창문 너머로 빠져나온 남매':'마녀를 이긴 용감한 그레텔'):(C.clue==='map'?'나룻배를 타고 건넌 밤의 강':'요정의 빛을 따라 찾은 집')}}catch(e){}
  return sp}})();
