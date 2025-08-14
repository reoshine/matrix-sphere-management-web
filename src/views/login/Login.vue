<template>
  <div class="login_container">

  </div>
</template>

<script>
import {login} from '@/api/api'

export default {
  name: "Login",
  data() {
    return {
    };
  },
  methods: {
  },
  created() {
    let loginUrl = window.location.href
    console.log(loginUrl)
    if (loginUrl.includes('/login')) {
      let params = loginUrl.split('?')
      if (params[1] === undefined) {
        login()
      } else {
        let tokenStr = params[1].split('&')
        let accessTokenStr = tokenStr[0].split('=')
        if (accessTokenStr[0] === 'accessToken') {
          localStorage.setItem("adpSsoToken", accessTokenStr[1]);
        }
        let refreshTokenStr = tokenStr[1].split('=')
        if (refreshTokenStr[0] === 'refreshToken') {
          localStorage.setItem("adpSsoRefreshToken", refreshTokenStr[1]);
        }
        this.$router.replace("/accountManagement/accountList");
      }
    }
  }
};
</script>

<style lang="less" scoped>
.login_container {
  background-color: #2b4b6b;
  height: 100%;
}

.login_box {
  width: 450px;
  height: 300px;
  background-color: #fff;
  border-radius: 3px;
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);

  .avator_box {
    width: 130px;
    height: 130px;
    border: 1px solid #eee;
    border-radius: 50%;
    padding: 2px;
    box-shadow: 0 0 10px #ddd;
    position: absolute;
    left: 50%;
    transform: translate(-50%, -50%);
    background-color: #fff;

    img {
      width: 100%;
      height: 100%;
      border-radius: 50%;
      background-color: #eee;
    }
  }
}

.login_form {
  position: absolute;
  bottom: 0;
  width: 100%;
  padding: 0 20px;
  box-sizing: border-box;
}

.btns {
  display: flex;
  justify-content: flex-end;
}
</style>
