export class UserRequest {
  constructor(username, password) {
    ((this.Username = username),
      (this.Password = password),
      (this.Suspendido = false));
  }
}
