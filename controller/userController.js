import { usersList } from "../model/UserModel.js";

export function handleUser(req,resp){
    const users = usersList();
  resp.render('User',{users});
}