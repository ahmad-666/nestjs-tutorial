import {type User} from '../../users/users.entity.js'

export interface Payload extends  Omit<User,"password">{}

