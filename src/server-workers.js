/*
 * Copyright (c) 2021 RethinkDNS and its authors.
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 */

// PR lint touch
import * as util from "./commons/util.js";
import { handleRequest } from "./core/doh.js";
import "./core/workers/config.js";
import * as system from "./system.js";

export default {
  // workers/runtime-apis/fetch-event#syntax-module-worker
  async fetch(request, env, context) {
    return await serveDoh(request, env, context);
  },
};