import { SqliteDurableObject } from "rwsdk/db"
import { migrations } from "./migration"

export class AppDurableObject extends SqliteDurableObject {
  migrations = migrations
}
