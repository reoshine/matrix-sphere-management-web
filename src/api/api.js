import axios from 'axios'

export function login() {
  return axios.get('/adp-sso/sso/login')
}

export function logout() {
  return axios.get('/adp-sso/logout')
}

export function authorize() {
  return axios.get("/adp-sso/client/login")
}

// ====================================== 系统管理 ======================================
export function getSysParamList(data) {
  return axios.post('/adp-management/sysParam/getSysParamList', data)
}

export function getSysParamOptionList(data) {
  return axios.post('/adp-management/sysParam/getSysParamOptionList', data)
}

export function modifySysParam(data) {
  return axios.post('/adp-management/sysParam/modifySysParam', data)
}

// ====================================== 用户管理 ======================================
export function getAccountPage(data) {
  return axios.post('/adp-management/account/getAccountPage', data)
}

export function addAccount(data) {
  return axios.post('/adp-management/account/addAccount', data)
}

export function getById(data) {
  return axios.post(`/adp-management/account/getById/${data}`)
}

export function modifyAccount(data) {
  return axios.post('/adp-management/account/modifyAccount', data)
}

export function removeAccount(data) {
  return axios.post(`/adp-management/account/removeAccount/${data}`)
}

export function getMenuList(data) {
  return axios.get(`/adp-management/menu/getMenuList/${data}`)
}

export function addAccountRole(data) {
  return axios.post('/adp-management/account/addAccountRole', data)
}

export function getAccountRoleByAccountId(data) {
  return axios.get(`/adp-management/account/getAccountRoleByAccountId/${data}`)
}

export function removeAccountRole(data) {
  return axios.post('/adp-management/account/removeAccountRole', data)
}

// ====================================== 角色管理 ======================================
export function getRoleById(data) {
  return axios.get(`/adp-management/role/getById/${data}`)
}

export function getRolePage(data) {
  return axios.post('/adp-management/role/getRolePage', data)
}

export function modifyRole(data) {
  return axios.post('/adp-management/role/modifyRole', data)
}

export function addRole(data) {
  return axios.post('/adp-management/role/addRole', data)
}

export function removeRole(data) {
  return axios.post(`/adp-management/role/removeRole/${data}`)
}

export function addRoleMenu(data) {
  return axios.post('/adp-management/role/addRoleMenu', data)
}

export function getRoleMenuByRoleId(data) {
  return new Promise((resolve, reject) => {
    axios.get(`/adp-management/role/getRoleMenuByRoleId/${data}`)
        .then(response => {
      resolve(response)
    }, err => {
      reject(err)
    })
  })
}

export function getRoleList() {
  return axios.get('/adp-management/role/getRoleList')
}

// ====================================== 权限管理 ======================================

export function getAuthorityById(data) {
  return axios.get(`/adp-management/authority/getById/${data}`)
}

export function getAuthorityPage(data) {
  return axios.post('/adp-management/authority/getAuthorityPage', data)
}

export function addAuthority(data) {
  return axios.post('/adp-management/authority/addAuthority', data)
}

export function modifyAuthority(data) {
  return axios.get('/adp-management/authority/modifyAuthority', data)
}

export function removeAuthority(data) {
  return axios.get(`/adp-management/authority/removeAuthority/${data}`)
}

// ====================================== 应用管理 ======================================
export function getProjectPage(data) {
  return axios.post('/adp-management/project/getProjectPage', data)
}

export function getProjectById(data) {
  return axios.get(`/adp-management/project/getById/${data}`)
}

export function saveProject(data) {
  return axios.post('/adp-management/project/saveProject', data)
}

export function modifyProject(data) {
  return axios.post('/adp-management/project/modifyProject', data)
}

export function removeProject(data) {
  return axios.post(`/adp-management/project/removeProject/${data}`)
}
