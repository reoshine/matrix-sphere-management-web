import Vue from 'vue'
import Router from 'vue-router'

Vue.use(Router)

const windows_default_suffix = ' | matrix-sphere-management';

const router = new Router({
  routes: [
    {
      path: '/login',
      component: () => import('@/views/login/Login.vue'),
      meta: {
        title: '登录matrix-sphere-management后台管理平台'
      }
    },
    {
      path: '/',
      component: resolve => require(['@/components/common/Home.vue'], resolve),
      meta: {
        title: 'matrix-sphere-matrix运维部署平台'
      },
      children: [
        {
          path: '/accountManagement/accountList',
          name: 'Account',
          component: (resolve) => require(['@/views/account/Account.vue'], resolve),
          meta: {
            title: '用户管理'
          },
        },
        {
          path: '/accountManagement/authorityManagement',
          name: 'Authority',
          component: (resolve) => require(['@/views/authority/Authority.vue'], resolve),
          meta: {
            title: '权限管理'
          },
        },
        {
          path: '/accountManagement/roleManagement',
          name: 'Role',
          component: (resolve) => require(['@/views/role/Role.vue'], resolve),
          meta: {
            title: '角色管理'
          },
        },
        {
          path: '/accountManagement/roleAuthority',
          name: 'RoleAuthority',
          component: (resolve) => require(['@/views/role/RoleAuthority.vue'], resolve),
          meta: {
            title: '角色管理'
          },
        },
        {
          path: '/projectManagement/projectList',
          name: 'ProjectList',
          component: (resolve) => require(['@/views/projectManagement/ProjectList.vue'], resolve),
          meta: {
            title: '应用管理'
          },
        },
        {
          path: '/systemManagement/systemParamManagement',
          name: 'SystemParamManagement',
          component: (resolve) => require(['@/views/systemManagement/SystemParamManagement.vue'], resolve),
          meta: {
            title: '系统参数管理'
          },
        },
      ]
    }
  ],
  mode: 'history',
  // base: '/matrix-sphere-management/',
  linkActiveClass: 'active'
})

router.beforeEach((to, from, next) => {
  document.title = to.meta.title + windows_default_suffix
  next()
})

export default router
