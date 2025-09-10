import { BaseFetch } from "../main-model"
export default class UserModel extends BaseFetch {
    getUserTableList = (data) =>
    this.authFetch({
      url: "api/User/getEmployeeTableList",
      method: "POST",
      body: JSON.stringify(data),
    })

    getUserTableById = (data) =>
    this.authFetch({
      url: "api/User/getUserTableById",
      method: "POST",
      body: JSON.stringify(data),
    })

    createUserTable = (data) =>
    this.authFetch({
      url: "api/User/createUserTable",
      method: "POST",
      body: JSON.stringify(data),
    })

    editUserTable = (data) =>
    this.authFetch({
      url: "api/User/editUserTable",
      method: "POST",
      body: JSON.stringify(data),
    })
    
    deleteUserTable = (data) =>
    this.authFetch({
      url: "api/User/deleteUserTable",
      method: "POST",
      body: JSON.stringify(data),
    })

    UpdateSettings = (data) =>
    this.authFetch({
      url: "api/User/UpdateSettings",
      method: "POST",
      body: JSON.stringify(data),
    })
}
