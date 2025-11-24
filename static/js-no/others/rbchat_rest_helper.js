
"use strict";

/**
 * RainbowChat的所有Http Rest接口调用及服务端返回结果解析实用方法。
 *
 * @author Jack Jiang(http://www.52im.net/space-uid-1.html)
 * @version 1.0
 * @since 1.0
 */

(function () {
  // var isconsole = false;
  // var isconsole = localStorage.getItem('console')||false;
  /**
   * 一个通用的RainbowChat-Web http rest接口请求和处理实用方法（本方法使用JSONP方式，可完美支持任何跨域调用问题）。
   * <p>
   *     本方法调用的是基于jQuery-jsonp库，实现了jQuery无法解决跨域调用时的异
   * 常处理问题（jQuery中无法捕获跨域调用时出现的异常）。
   * </p>
   * <p>
   *     本方接口的返回值字段定义以http rest服务端框架中的相关定义为准，请务必与其保持一致。
   * </p>
   *
   * @param processorId、jobDispatchId、actionId、newDataObj、oldDataObj 详见http rest接口报务端的接口处理逻辑（即http MVC框架原理）
   * @param logTag log标签（仅用于log的输出），非必须参数
   * @param fnForSucess 接口成功调用完成后的回调函数
   * @param fnForFail 接口调用失败后的回调函数
   * @param isShowLoadingToast true表示在进行网络请求时会自动显示一个“载入中”的Toast，并在请求完成或出错时取消显示
   */

  var _jsonpFromHttpRestServer = function (
    processorId,
    jobDispatchId,
    actionId,
    newDataObj,
    oldDataObj,
    logTag,
    fnForSucess,
    fnForFail,
    isShowLoadingToast
  ) {

    // isconsole && console.log('10.执行_jsonpFromHttpRestServer公用请求方法')

    // 打印rest接口的编号，方便与服务端的接口调试
    var printRestNum = function (processorId, jobDispatchId, actionId) {
      var ret = "";
      if (processorId > 0) ret += processorId;
      if (jobDispatchId > 0) ret += "-" + jobDispatchId;
      if (actionId > 0) ret += "-" + actionId;

      return ret;
    };

    var REST_NUM_STR =
      "接口" + printRestNum(processorId, jobDispatchId, actionId) + "→";


    // isconsole && console.log('11._jsonpFromHttpRestServer本次请求的接口', REST_NUM_STR)

    // isconsole && console.log('11._jsonpFromHttpRestServer本次请求的接口', REST_NUM_STR)
    // 【newData字段内容准备】
    // （如果此字段内容是对象则要转JSON字串并进行url encode，否帖如存在特殊符号http get会出问题的——这是常识）
    var newDataJSON = newDataObj;
    var newDataJSONAfterEncode = null;
    if (newDataObj && !RBChatUtils.isString(newDataObj)) {
      // newDataJSON = newDataObj;
      newDataJSON = JSON.stringify(newDataObj);
      // isconsole && console.log("newDataJSON.stringify", newDataJSON);
    }
    if (newDataJSON) {
      newDataJSONAfterEncode = newDataJSON; // encodeURIComponent也会自动对包括html的格式字符在内的相关字符进行转义处理
      // newDataJSONAfterEncode = encodeURIComponent(newDataJSON); // encodeURIComponent也会自动对包括html的格式字符在内的相关字符进行转义处理
      // isconsole && console.log("newDataJSONAfterEncode", newDataJSONAfterEncode);
    }
    // 【oldData字段内容准备】
    // （如果此字段内容是对象则要转JSON字串并进行url encode ，否帖如存在特殊符号http get会出问题的——这是常识）
    var oldDataJSON = oldDataObj;
    var oldDataJSONAfterEncode = null;
    if (oldDataObj && !RBChatUtils.isString(oldDataObj)) {
      oldDataJSON = JSON.stringify(oldDataObj);
    }
    if (oldDataJSON) {
      oldDataJSONAfterEncode = encodeURIComponent(oldDataJSON);
    }
    // isconsole && console.log('11.执行_jsonpFromHttpRestServer公用请求方法，里 RBChatUtils.logToConsole(）方法，获取历史记录')
    // 获取历史记录
    // RBChatUtils.logToConsole(
    //   "[AJAX/JSONP-『" +
    //   REST_NUM_STR +
    //   logTag +
    //   "』准备➊] 马上调用接口，调用时传递的参数为：" +
    //   "processorId=" +
    //   processorId +
    //   ", jobDispatchId=" +
    //   jobDispatchId +
    //   ", actionId=" +
    //   actionId +
    //   ", device=0" +
    //   ", newData=" +
    //   newDataJSON +
    //   ", oldDataJSON=" +
    //   oldDataJSON +
    //   ", newDataJSONAfterEncode=" +
    //   newDataJSONAfterEncode +
    //   ", oldDataJSONAfterEncode=" +
    //   oldDataJSONAfterEncode +
    //   ", fnForSucess is null?" +
    //   !fnForSucess +
    //   ", fnForFail is null?" +
    //   !fnForFail
    // );
    // 显示“加载中”提示
    // var loadingToastId = -1;
    // if (isShowLoadingToast) {
    //   loadingToastId = RBChatToastHelper.showToast_Loading(null);
    // }

    var localUserUid = "";
    if (window.IMSDK) {
      localUserUid =
        IMSDK.getLoginInfo() && IMSDK.getLoginInfo().loginUserId
          ? IMSDK.getLoginInfo().loginUserId
          : "";
      // localUserUid = localUserUid ? localUserUid : "";
    }
    // 【开始调用HTTP REST接口】

    var curData = {};

    // var testtext ={loginName:"407@.com",loginPsw:"6ac1e56bc78f031059be7be854522c4c",deviceInfo:"chrome 92.0.4515.159",osType:0,clientVersion:""}

    curData.processorId = processorId;
    curData.jobDispatchId = jobDispatchId;
    curData.actionId = actionId;
    curData.device = 0;
    curData.uid = localUserUid;
    // curData.format = "jsonp"; // uid和token参数当前非必须！;
    curData.token = "99999999999999"; // uid和token参数当前非必须！;
    curData.newData = newDataJSONAfterEncode;
    curData = JSON.stringify(curData);


    // console.log('登录接口',window.$urlConfig.imUrl + "rest_post")
    $.ajax({
      type: "POST",
      url: window.$urlConfig.imUrl + "rest_post",
      data: curData,
      // data: newData2,
      // contentType:"application/json",
      contentType: "application/json; charset=utf-8",
      success: function (json) {
        console.log('json',json)
        {
          // RBChatUtils.logToConsole(
          //   "[AJAX/JSONP-『" +
          //   REST_NUM_STR +
          //   logTag +
          //   "』返回➋] 服务端返回的原始json内容：" +
          //   JSON.stringify(json)
          // );

          // 解析服务端返回的内容
          var success = json.success;
          var returnValueJSONString = json.returnValue;

          // GET接口正常处理完成并返回
          if (success === true) {
            // RBChatUtils.logToConsole(
            //   "[AJAX/JSONP-『" +
            //   REST_NUM_STR +
            //   logTag +
            //   "』解析后➌] 服务端返回的数据解析后：code=" +
            //   success +
            //   ",returnValue=" +
            //   returnValueJSONString
            // );

            if (fnForSucess) {
              fnForSucess(returnValueJSONString);
            }
          } else {
            // 不要用console.error，因为它会中断代码继续向下执行
            // console.warn(
            //   "[AJAX/JSONP-『" +
            //   REST_NUM_STR +
            //   logTag +
            //   "』解析后➌] 服务端接口处理完成，但服务端查询出错了：" +
            //   returnValueJSONString
            // );
            if (fnForFail) {
              fnForFail(returnValueJSONString);
            }
          }
        }
      },
      error: function () {

        if (fnForFail) {
          fnForFail();
        }
        // isconsole && console.log("im登录接口失败");

      },
      dataType: "json"
    });



  };

  // rest helper对象！
  var restHelper = {
    /**
     * 【接口1009】HTTP登陆认证请求接口调用.
     *
     * 说明：一个典型的IM系统的登陆，通常会分为2步：即1）通过http的sso单点接口认证身份并返回合
     *      法身份数据（就像本接口所实现的一样）、2）将认证后的身份信息（主要是loginUserId和token）
     *      提交给IM服务器，再由IM服务器进行IM长连接的合法性检查，进而决定是否允许此次socket长连接的建立.
     *
     * @param loginNameStr
     * @param loginPswStr
     * @param fnForSucess
     * @param fnForFail
     */
    // 登录接口
    submitLoginToServer: function (
      loginNameStr,
      loginPswStr,
      fnForSucess,
      fnForFail
    ) {
      // 要提交给服务端的参数
      // var loginInfoObj = {
      //   actionId: -9999999,
      //   jobDispatchId: -9999999,
      //   processorId: 2001,
      //   device: 0,
      //   newData: {
      //     loginName: loginNameStr,
      //     loginPsw: loginPswStr,
      //     clientVersion: "",
      //     deviceInfo: RBChatUtils.getBrowserInfo(),
      //     osType: 0
      //   }
      // };

      var loginInfoObj = {
        loginName: loginNameStr,
        loginPsw: loginPswStr,
        deviceInfo: RBChatUtils.getBrowserInfo(),
        osType: 2,
        // osType: 0,
        clientVersion: "20200922"
      };

      // isconsole && console.log("loginInfoObj", loginInfoObj);
      // isconsole && console.log('im登录方法内接口-MyProcessorConst.PROCESSOR_LOGIN_4ALL,', MyProcessorConst.PROCESSOR_LOGIN_4ALL,)

      _jsonpFromHttpRestServer(
        MyProcessorConst.PROCESSOR_LOGIN_4ALL,
        // -1,
        // -1,
        -9999999,
        -9999999,
        loginInfoObj,
        null,
        "登陆接口",
        fnForSucess,
        fnForFail
      );
    },

    /**
     * 【接口1008-2-7】获取本地用户的好友列表接口调用.
     *
     * 返回值为：ArrayList<RosterElementEntity>数组转JSON后的字符串.
     *
     * @param fnForSucess
     * @param fnForFail
     */
    submitGetRosterToServer: function (uid, fnForSucess, fnForFail) {
      var loginInfoObj = uid;

      _jsonpFromHttpRestServer(
        MyProcessorConst.PROCESSOR_LOGIC,
        JobDispatchConst.LOGIC_ROSTER,
        SysActionConst.ACTION_APPEND1,
        loginInfoObj,
        null,
        "好友列表接口",
        fnForSucess,
        fnForFail
      );
    },

    /**
     * 【接口1008-5-7】删除指定的好友接口调用.
     *
     * @param localUserUid 本地用户uid
     * @param selectedFriendUid 要删除的好友uid
     * @param fnForSucess
     * @param fnForFail
     */
    submitDeleteFriendToServer: function (
      localUserUid,
      selectedFriendUid,
      fnForSucess,
      fnForFail
    ) {
      // 要提交给服务端的参数
      var m = {
        local_uid: localUserUid,
        friend_uid: selectedFriendUid
      };

      _jsonpFromHttpRestServer(
        MyProcessorConst.PROCESSOR_LOGIC,
        JobDispatchConst.LOGIC_DELETE$FRIEND,
        SysActionConst.ACTION_APPEND1,
        JSON.stringify(m),
        null,
        "删除好友接口",
        fnForSucess,
        fnForFail,
        true
      );
    },

    /**
     * 【接口1008-5-8】删除聊天消息记录接口调用.
     * 支持：删除一对一好友或陌生人聊天记录（即删除“我”与指定uid用户的记录）、群聊记录
     *
     * @param isDeleteGroupChatting true表示本次删除的是群聊记录，否则删除的是单聊记录
     * @param gid 要删除的群聊id（本参数只在isDeleteGroupChatting=true时有意义）
     * @param localUserUid 本地用户的uid（本参数在isDeleteGroupChatting=true时表示群成员uid，isDeleteGroupChatting=false时表示单聊中的“我”）
     * @param selectedUserUid 要删除的单聊“对方”uid（本参数只在isGroupChatting=false时有意义）
     * @param fnForSucess
     * @param fnForFail
     * @since 4.5
     */
    submitDeleteChattingMsgToServer: function (
      isDeleteGroupChatting,
      gid,
      localUserUid,
      selectedUserUid,
      fnForSucess,
      fnForFail
    ) {
      // 要提交给服务端的参数
      var m = null;

      if (isDeleteGroupChatting) {
        // 要提交给服务端的参数
        m = {
          gid: gid, // 群id
          luid: localUserUid // 提起删除请求的群成员用户uid
        };
      } else {
        // 要提交给服务端的参数
        m = {
          luid: localUserUid, // local uid（即“我”的uid）
          ruid: selectedUserUid // 选中的 uid（即“对方”的uid）
        };
      }

      _jsonpFromHttpRestServer(
        MyProcessorConst.PROCESSOR_LOGIC,
        JobDispatchConst.LOGIC_DELETE$FRIEND,
        SysActionConst.ACTION_APPEND2,
        JSON.stringify(m),
        null,
        "删除聊天记录接口",
        fnForSucess,
        fnForFail,
        true
      );
    },

    /**
     * 【接口1008-26-7】查询首页历史“消息”数据的接口调用。
     *
     * @param localUserUid 被查询者的uid
     * @param startTime 数据查询范围的起始时间（此参数为空表示服务端查询时不区分时间范围），形如：“2019-01-01 10:02:02”
     * @param fnForSucess
     * @param fnForFail
     */
    queryAlarmsHistoryFromServer: function (
      localUserUid,
      startTime,
      fnForSucess,
      fnForFail
    ) {
      // 要提交给服务端的参数
      var m = {
        uid: localUserUid,
        starttime: startTime
      };

      _jsonpFromHttpRestServer(
        MyProcessorConst.PROCESSOR_LOGIC,
        JobDispatchConst.LOGIC_COMMON_QUERY_MGR,
        SysActionConst.ACTION_APPEND1,
        JSON.stringify(m),
        null,
        '首页历史"消息"列表接口',
        fnForSucess,
        fnForFail,
        false
      );
    },

    /**
     * 【接口1008-26-8】:查询聊天消息记录.
     * 支持：一对一聊天记录的返回（即“我”与指定uid用户的记录）、群聊记录的返回。
     *
     * @param isGroupChatting true表示本次查询的是群聊记录，否则查询的是单聊记录
     * @param gid 要查询的群聊id（本参数只在isGroupChatting=true时有意义）
     * @param localUserUid 本地用户的uid（本参数在isGroupChatting=true时表示群成员uid，isGroupChatting=false时表示单聊中的“我”）
     * @param friendUid 聊天对象的uid（即对方的uid）（本参数只在isGroupChatting=false时有意义）
     * @param orderby 排序方式： 1 表示按消息时间DESC逆序，0 表示按消息时间ASC顺序排序
     * @param starttime 聊天记录查询范围的起始时间（为空表示不区分时间范围），形如：“2019-01-01 10:02:02”
     * @param endtime 聊天记录查询范围的结束时间（为空表示查询截止当前时间），形如：“2019-01-01 10:02:02”
     * @param fnForSucess
     * @param fnForFail
     */
    queryChattingHistoryFromServer: function (
      isGroupChatting,
      gid,
      localUserUid,
      friendUid,
      orderby,
      starttime,
      endtime,
      fnForSucess,
      fnForFail
    ) {
      var m = null;

      if (isGroupChatting) {
        // 要提交给服务端的参数
        m = {
          gid: gid, // 被查群id
          luid: localUserUid, // local uid（即“我”的uid）
          orderby: orderby, // 排序方式： 1 表示按消息时间DESC逆序，0 表示按消息时间ASC顺序排序
          starttime: starttime, // 聊天记录查询范围的起始时间（为空表示不区分时间范围），形如：“2019-01-01 10:02:02”
          endtime: endtime // 聊天记录查询范围的结束时间（为空表示查询截止当前时间），形如：“2019-01-01 10:02:02”
        };
      } else {
        // 要提交给服务端的参数
        m = {
          luid: localUserUid, // local uid（即“我”的uid）
          ruid: friendUid, // remote uid（即“对方”的uid）
          orderby: orderby, // 排序方式： 1 表示按消息时间DESC逆序，0 表示按消息时间ASC顺序排序
          starttime: starttime, // 聊天记录查询范围的起始时间（为空表示不区分时间范围），形如：“2019-01-01 10:02:02”
          endtime: endtime // 聊天记录查询范围的结束时间（为空表示查询截止当前时间），形如：“2019-01-01 10:02:02”
        };
      }
      // console.log('queryChattingHistoryFromServer',
      //   JobDispatchConst.LOGIC_COMMON_QUERY_MGR,
      //   SysActionConst.ACTION_APPEND2,
      //   JSON.stringify(m),
      //   null,
      //   "历史聊天记录接口",
      //   fnForSucess,
      //   fnForFail,
      //   true)
      _jsonpFromHttpRestServer(
        MyProcessorConst.PROCESSOR_LOGIC,
        JobDispatchConst.LOGIC_COMMON_QUERY_MGR,
        SysActionConst.ACTION_APPEND2,
        JSON.stringify(m),
        null,
        "历史聊天记录接口",
        fnForSucess,
        fnForFail,
        true
      );
    },

    /**_jsonpFromHttpRestServer
     * 【接口1008-3-8】获取用户/好友的个人信息接口调用.
     *
     * @param use_mail true表示用好友的mail地址查找，否则表示用好友的uid查找
     * @param user_mail 用户或好友的mail地址（use_mail为true时本参数必须不为空哦）
     * @param user_uid 用户或好友的uid（use_mail为false时本参数必须不为空哦）
     * @param fnForSucess
     * @param fnForFail
     * @param isShowLoadingToast true表示在进行网络请求时会自动显示一个“载入中”的Toast，并在请求完成或出错时取消显示
     */
    //  获取用户/好友的个人信息接口调用.
    submitGetUserInfoToServer: function (
      use_mail,
      user_mail,
      user_uid,
      fnForSucess,
      fnForFail,
      isShowLoadingToast,
      logTAG
    ) {
      // 要提交给服务端的参数
      var m = {
        use_mail: use_mail ? "1" : "0", // "1"表示用好友的mail地址查找，否则表示用好友的uid查找
        friend_mail: user_mail, // 用户或好友的mail地址（use_mail为true时本参数必须不为空哦）
        friend_uid: user_uid // 用户或好友的uid（use_mail为false时本参数必须不为空哦）
      };
      // isconsole && console.log('8 执行submitGetUserInfoToServer(),参数', m)
    //  console.log('9',
    //     SysActionConst.ACTION_APPEND2,
    //     JSON.stringify(m),
    //     '',
    //     logTAG,
    //     fnForSucess,
    //     fnForFail,
    //     isShowLoadingToast)

      _jsonpFromHttpRestServer(
        MyProcessorConst.PROCESSOR_LOGIC,//原
        // MyProcessorConst.PROCESSOR_LOGIN_4ALL,//my
        JobDispatchConst.LOGIC_SNS,
        SysActionConst.ACTION_APPEND2,
        JSON.stringify(m),
        null,
        logTAG ? logTAG : "查询用户信息接口",
        fnForSucess,
        fnForFail,
        isShowLoadingToast
      );
    },

    /**
     * 【接口1008-10-9】查询个人相册、个人介绍语音留言的完整数据列表（
     * 目前用于客户端个人信息查看界面中显示照片和语音完整列表时使用）的接口调用.
     *
     * @param resourceType 要查询的资源类型：0表示查询个人相册数据、1表示查询个人语音介绍数据
     * @return 返回结果是 2 维数组，子数组单元含义分别是:“resourceId、资源文件名、资源大小(人类可读)
     *          、资源大 小(单位:字节)、被查看数、上传时间”
     */
    queryPhotosOrVoicesListFromServer: function (
      resourceOfUid,
      resourceType,
      fnForSucess,
      fnForFail
    ) {
      // 要提交给服务端的参数
      var m = {
        user_uid: resourceOfUid,
        res_type: resourceType
      };

      _jsonpFromHttpRestServer(
        MyProcessorConst.PROCESSOR_LOGIC,
        JobDispatchConst.LOGIC_MGR$PROFILE,
        SysActionConst.ACTION_APPEND3,
        JSON.stringify(m),
        null,
        "查询用户" + ("0" == resourceType ? "相册" : "语音介绍") + "接口",
        fnForSucess,
        fnForFail,
        true
      );
    },

    /**
     * 【接口1008-3-9】“密记密码”邮件请求接口调用.
     * <p>
     * 注意：因为发送邮件是个比较慢的过程，为了提升客户端体验，此次的接口调用时服务端
     * 返回了只是表示邮件请求已发到服务器，但至于服务器有没有成功发出，那就不知道了，
     * 否则需要等到服务端发送邮件完成的话，会等更多时间，这样就影响用户体验了。
     *
     * @param receiveProcessedMail 接收“忘记密码”处理邮件的邮箱地址
     */
    submitForgotPasswordToServer: function (
      receiveProcessedMail,
      fnForSucess,
      fnForFail
    ) {
      _jsonpFromHttpRestServer(
        MyProcessorConst.PROCESSOR_LOGIC,
        JobDispatchConst.LOGIC_SNS,
        SysActionConst.ACTION_APPEND3,
        receiveProcessedMail,
        null,
        "密记密码接口",
        fnForSucess,
        fnForFail,
        false
      );
    },

    /**
     * 【接口1008-1-7】用户注册接口调用.
     */
    submitRegisterToServer: function (
      user_mail,
      nickname,
      user_psw,
      user_sex,
      fnForSucess,
      fnForFail
    ) {
      // 要提交给服务端的参数
      var m = {
        user_mail: user_mail, // 注册邮箱
        nickname: nickname, // 昵称
        user_psw: user_psw, // 登陆密码
        user_sex: user_sex // 性别：0 女、1 男
      };

      _jsonpFromHttpRestServer(
        MyProcessorConst.PROCESSOR_LOGIC,
        JobDispatchConst.LOGIC_REGISTER,
        SysActionConst.ACTION_APPEND1,
        JSON.stringify(m),
        null,
        "注册接口",
        fnForSucess,
        fnForFail,
        false
      );
    },

    /**
     * 【接口1008-1-25】更新昵称、性别、个性签名、个人其它说明的综合接口.
     */
    submitUserInfoModifiyToServer: function (
      newNickname,
      newSex,
      newWhatsup,
      newOthercaption,
      uid,
      fnForSucess,
      fnForFail
    ) {
      // 要提交给服务端的参数
      var m = {
        nickName: newNickname, // 修改后的昵称
        sex: newSex, // 修改后的性别
        whats_up: newWhatsup, // 修改后的个性签名
        user_desc: newOthercaption, // 修改后的其它说明
        uid: uid // 被修改者的uid
      };

      _jsonpFromHttpRestServer(
        MyProcessorConst.PROCESSOR_LOGIC,
        JobDispatchConst.LOGIC_REGISTER,
        SysActionConst.ACTION_APPEND7,
        JSON.stringify(m),
        null,
        "个人信息修改接口",
        fnForSucess,
        fnForFail,
        true
      );
    },

    /**
     * 【接口1008-1-22】用户What'sUp（个性签名）修改接口调用.
     *
     * @param localUid 本地用户的uid
     * @param whats_up 要修改的个性签名内容
     * @fnForSucess DataFromServer中sucess参数：true表示本次接口成功完成、否则表失败，
     * 			returnValue：1 表示更新成功，否则失败。具体返回值详见接口文档！
     */
    submitUserWhatsUpModifiyToServer: function (
      localUid,
      whats_up,
      fnForSucess,
      fnForFail
    ) {
      // 要提交给服务端的参数
      var m = {
        uid: localUid, // 本地用户uid
        whats_up: whats_up // 修改后的个性签名
      };

      _jsonpFromHttpRestServer(
        MyProcessorConst.PROCESSOR_LOGIC,
        JobDispatchConst.LOGIC_REGISTER,
        SysActionConst.ACTION_APPEND4,
        JSON.stringify(m),
        null,
        "个性签名修改接口",
        fnForSucess,
        fnForFail,
        true
      );
    },

    /**
     * 【接口1008-4-7】获取离线加好友请求接口.
     */
    submitGetOfflineAddFriendsReqToServer: function (
      localUid,
      fnForSucess,
      fnForFail
    ) {
      _jsonpFromHttpRestServer(
        MyProcessorConst.PROCESSOR_LOGIC,
        JobDispatchConst.LOGIC_GET_OFFLINE_ADD$FRIENDS$REQ,
        SysActionConst.ACTION_APPEND1,
        localUid,
        null,
        "离线加好友请求接口",
        fnForSucess,
        fnForFail,
        true
      );
    },

    /**
     * 【接口1008-4-9】获取未处理的加好友请求总数.
     */
    submitGetOfflineAddFriendsReqCountToServer: function (
      localUid,
      fnForSucess,
      fnForFail
    ) {
      _jsonpFromHttpRestServer(
        MyProcessorConst.PROCESSOR_LOGIC,
        JobDispatchConst.LOGIC_GET_OFFLINE_ADD$FRIENDS$REQ,
        SysActionConst.ACTION_APPEND3,
        localUid,
        null,
        "未处理离线好友请求数接口",
        fnForSucess,
        fnForFail,
        true
      );
    },

    /**
     * 【接口1008-3-25】被添加者【同意】加好友请求的处理接口.
     */
    submitPROCESS_ADD$FRIEND$REQ_B$TO$SERVER_AGREE: function (
      srcUserUid,
      localUserUid,
      localUserNickName,
      fnForSucess,
      fnForFail
    ) {
      // 要提交给服务端的参数（本参数即CMDBody4ProcessFriendRequest对象，
      // 详见：http://docs.52im.net/extend/docs/api/rainbowchatserver4_pro/com/x52im/rainbowchat/im/dto/CMDBody4ProcessFriendRequest.html）
      var m = {
        srcUserUid: srcUserUid, // 发起好友请求的源用户（A）UID
        localUserUid: localUserUid, // 接收好友请求的目标用户（B）UID，也是本次处理好友请求的发起方
        localUserNickName: localUserNickName // 处理者的昵称：此字段在"拒绝"操作时有用哦.
      };

      _jsonpFromHttpRestServer(
        MyProcessorConst.PROCESSOR_LOGIC,
        JobDispatchConst.LOGIC_SNS,
        SysActionConst.ACTION_APPEND7,
        JSON.stringify(m),
        null,
        "【同意】加好友处理接口",
        fnForSucess,
        fnForFail,
        true
      );
    },

    /**
     * 【接口1008-3-25】被添加者【拒绝】加好友请求的处理接口.
     */
    submitPROCESS_ADD$FRIEND$REQ_B$TO$SERVER_REJECT: function (
      srcUserUid,
      localUserUid,
      localUserNickName,
      fnForSucess,
      fnForFail
    ) {
      // 要提交给服务端的参数（本参数即CMDBody4ProcessFriendRequest对象，
      // 详见：http://docs.52im.net/extend/docs/api/rainbowchatserver4_pro/com/x52im/rainbowchat/im/dto/CMDBody4ProcessFriendRequest.html）
      var m = {
        srcUserUid: srcUserUid, // 发起好友请求的源用户（A）UID
        localUserUid: localUserUid, // 接收好友请求的目标用户（B）UID，也是本次处理好友请求的发起方
        localUserNickName: localUserNickName // 处理者的昵称：此字段在"拒绝"操作时有用哦.
      };

      _jsonpFromHttpRestServer(
        MyProcessorConst.PROCESSOR_LOGIC,
        JobDispatchConst.LOGIC_SNS,
        SysActionConst.ACTION_APPEND8,
        JSON.stringify(m),
        null,
        "【拒绝】加好友处理接口",
        fnForSucess,
        fnForFail,
        true
      );
    },

    /**
     * 【接口1008-3-24】用户A发起的添加好友请求的处理接口.
     *
     * @param friendUid 将要被添加的好友uid
     * @param saySomethingToHim 加好友时的验证说明（由请求发出方填写，像QQ一样），为非必填项
     */
    submitAddFriendRequestToServer: function (
      friendUid,
      saySomethingToHim,
      fnForSucess,
      fnForFail
    ) {
      // 读取本地用户信息
      var localUserInfo = LocalUserInfo.getObj();
      if (!localUserInfo) {
        if (fnForFail) {
          fnForFail();
        }
      }

      // 本地用户的uid
      var localUserUid = localUserInfo.user_uid;

      // 要提交给服务端的参数（本参数即CMDBody4AddFriendRequest对象，
      // 详见：http://docs.52im.net/extend/docs/api/rainbowchatserver4_pro/com/x52im/rainbowchat/im/dto/CMDBody4AddFriendRequest.html）
      var m = {
        friendUserUid: friendUid, // 将要被添加的好友uid
        localUserUid: localUserUid, // 发起请求的好友uid（即本地用户）
        desc: saySomethingToHim // 加好友时的验证说明（由请求发出方填写，像QQ一样）
      };

      _jsonpFromHttpRestServer(
        MyProcessorConst.PROCESSOR_LOGIC,
        JobDispatchConst.LOGIC_SNS,
        SysActionConst.ACTION_APPEND6,
        JSON.stringify(m),
        null,
        "发出加好友请求处理接口",
        fnForSucess,
        fnForFail,
        true
      );
    },

    /**
     * 【接口1008-4-8】获取离线聊天消息的接口调用.
     *
     * @param user_uid 离线消息所有者的uid
     * @param from_user_uid 离线消息由谁发送的uid。本参数为null表示取本地用户收到所有离线消息(不区分好友)，否则表示取指定好友发过来的离线消息！
     */
    submitGetOfflineChatMessagesToServer: function (
      user_uid,
      from_user_uid,
      fnForSucess,
      fnForFail
    ) {
      // 要提交给服务端的参数（详见服务端接口代码或http rest接口文档中的说明）
      var m = {
        user_uid: user_uid,
        from_user_uid: from_user_uid
      };

      _jsonpFromHttpRestServer(
        MyProcessorConst.PROCESSOR_LOGIC,
        JobDispatchConst.LOGIC_GET_OFFLINE_ADD$FRIENDS$REQ,
        SysActionConst.ACTION_APPEND2,
        JSON.stringify(m),
        null,
        "离线消息获取接口",
        fnForSucess,
        fnForFail,
        true
      );
    },

    /**
     * 【接口1008-1-9】修改登陆密码接口调用.
     *
     * @param oldPassword 原密码（用于服务端验证原密码的正确性）
     * @param newPassword 新密码
     * @param localUid 本地用户的uid
     * @return DataFromServer中sucess参数：true表示本次接口成功完成、否则表失败，
     * returnValue：1 表示更新成功，0 表示失败，2 表示原密码不正确。具体返回值详见接口文档！
     */
    submitUserPasswordModifiyToServer: function (
      oldPassword,
      newPassword,
      localUid,
      fnForSucess,
      fnForFail
    ) {
      // 要提交给服务端的参数（详见服务端接口代码或http rest接口文档中的说明）
      var m = {
        uid: localUid,
        old_psw: oldPassword,
        psw: newPassword
      };

      _jsonpFromHttpRestServer(
        MyProcessorConst.PROCESSOR_LOGIC,
        JobDispatchConst.LOGIC_REGISTER,
        SysActionConst.ACTION_APPEND3,
        JSON.stringify(m),
        null,
        "修改登陆密码接口",
        fnForSucess,
        fnForFail,
        true
      );
    },

    /**
     * 【接口1016-25-7】获取用户的群组列表的接口调用.
     *
     * 返回值为：ArrayList<GroupEntity>数组转JSON后的字符串（
     * GroupEntity对象详见：http://docs.52im.net/extend/docs/api/rainbowchatserver4_pro/com/x52im/rainbowchat/http/logic/dto/GroupEntity.html）
     *
     * @param user_uid 要获取群组列表的用户uid
     * @param fnForSucess
     * @param fnForFail
     */
    submitGetGroupsListFromServer: function (user_uid, fnForSucess, fnForFail) {
      _jsonpFromHttpRestServer(
        MyProcessorConst.PROCESSOR_GROUP_CHAT,
        JobDispatchConst.LOGIC_GROUP_QUERY_MGR,
        SysActionConst.ACTION_APPEND1,
        user_uid,
        null,
        "群组列表接口",
        fnForSucess,
        fnForFail
      );
    },

    /**
     * 【接口1016-25-9】查询群成员列表的接口调用.
     *
     * 返回值为：ArrayList<GroupMemberEntity>数组转JSON后的字符串（
     * GroupEntity对象详见：http://docs.52im.net/extend/docs/api/rainbowchatserver4_pro/com/x52im/rainbowchat/http/logic/dto/GroupEntity.html）
     *
     * @param gid 要获取的目标群组id
     * @param fnForSucess
     * @param fnForFail
     */
    submitGetGroupMembersListFromServer: function (gid, fnForSucess, fnForFail) {
      _jsonpFromHttpRestServer(
        MyProcessorConst.PROCESSOR_GROUP_CHAT,
        JobDispatchConst.LOGIC_GROUP_QUERY_MGR,
        SysActionConst.ACTION_APPEND3,
        gid,
        null,
        "群成员列表接口",
        fnForSucess,
        fnForFail
      );
    },

    /**
     * 【接口1016-24-7】创建群组的接口调用.
     *
     * @param localUserUid 创建者（群主）的uid
     * @param localUserNickname 群主昵称
     * @param members 群成员(一维 GroupMemberEntity 对象数组)
     * @return DataFromServer中sucess参数：true表示本次接口成功完成、否则表失败，
     * returnValue：1 表示更新成功，0 表示失败，2 表示原密码不正确。具体返回值详见接口文档！
     */
    submitCreateGroupToServer: function (
      localUserUid,
      localUserEmail,
      orderID,
      fnForSucess,
      fnForFail
    ) {
      // 要提交给服务端的参数（详见服务端接口代码或http rest接口文档中的说明）
      // var m = {
      //   // 创建者（群主）的uid
      //   owner_uid: localUserUid,
      //   // 群主昵称
      //   owner_nickname: localUserNickname,
      //   // 群成员
      //   members: JSON.stringify(members)
      // };
      var m = {
        // 创建者（群主）的uid
        owner_uid: localUserUid,
        // 商家账户
        member: localUserEmail,
        // 订单号
        orderId: orderID
      };

      _jsonpFromHttpRestServer(
        MyProcessorConst.PROCESSOR_GROUP_CHAT,
        JobDispatchConst.LOGIC_GROUP_BASE_MGR,
        // SysActionConst.ACTION_APPEND1,
        SysActionConst.ACTION_APPEND9,
        JSON.stringify(m),
        null,
        "建群接口",
        fnForSucess,
        fnForFail,
        true
      );
    },

    /**
     * 【接口1016-24-23】删除群成员或退群接口调用.
     *
     * @param del_opr_uid 本次删除或退群的操作人uid（群主踢人时本参数为群主，如果是用户自已退出退路时本参数为退出者自已）
     * @param del_opr_nickname 本次删除或退群的操作人昵称
     * @param membersBeDelete 要删除或退群的群员（如果只是个人退群时，本参数就是只有一行的2维数组，数组数据内容详见接口文档或服务端代码）
     * @param gid 本次删除发生的群id
     * @return DataFromServer中sucess参数：true表示本次接口成功完成、否则表失败，
     * returnValue：1 表示更新成功，否则失败。具体返回值详见接口文档！
     */
    submitDeleteOrQuitGroupToServer: function (
      del_opr_uid,
      del_opr_nickname,
      gid,
      membersBeDelete,
      fnForSucess,
      fnForFail
    ) {
      // 要提交给服务端的参数（详见服务端接口代码或http rest接口文档中的说明）
      var m = {
        del_opr_uid: del_opr_uid,
        del_opr_nickname: del_opr_nickname,
        gid: gid,
        members: JSON.stringify(membersBeDelete)
      };

      _jsonpFromHttpRestServer(
        MyProcessorConst.PROCESSOR_GROUP_CHAT,
        JobDispatchConst.LOGIC_GROUP_BASE_MGR,
        SysActionConst.ACTION_APPEND5,
        JSON.stringify(m),
        null,
        "删除群成员或退群接口",
        fnForSucess,
        fnForFail,
        true
      );
    },

    /**
     * 【接口1016-24-24】邀请入群的接口调用.
     *
     * @param invite_uid 邀请发起人的uid
     * @param invite_nickname 邀请发起人的昵称
     * @param invite_to_gid 邀请至群
     * @param members 被邀请的成员（2维数组，数组数据内容详见接口文档或服务端代码）
     * @return DataFromServer中sucess参数：true表示本次接口成功完成、否则表失败，
     * returnValue：1 表示更新成功，否则失败。具体返回值详见接口文档！
     */
    submitInviteToGroupToServer: function (
      invite_uid,
      invite_nickname,
      invite_to_gid,
      members,
      fnForSucess,
      fnForFail
    ) {
      // 要提交给服务端的参数（详见服务端接口代码或http rest接口文档中的说明）
      var m = {
        invite_uid: invite_uid,
        invite_nickname: invite_nickname,
        invite_to_gid: invite_to_gid,
        members: JSON.stringify(members)
      };

      _jsonpFromHttpRestServer(
        MyProcessorConst.PROCESSOR_GROUP_CHAT,
        JobDispatchConst.LOGIC_GROUP_BASE_MGR,
        SysActionConst.ACTION_APPEND6,
        JSON.stringify(m),
        null,
        "邀请入群接口",
        fnForSucess,
        fnForFail,
        true
      );
    },

    /**
     * 【接口1016-24-25】转让本群（仅开放给群主）接口调用.
     *
     * @param old_owner_uid 原群主uid
     * @param new_owner_uid 新群主uid（即将被转让为群主）
     * @param new_owner_nickname 新群主的昵称
     * @param gid 转让发生的群
     * @return DataFromServer中sucess参数：true表示本次接口成功完成、否则表失败，
     * returnValue：1 表示更新成功，否则失败。具体返回值详见接口文档！
     */
    submitTransferGroupToServer: function (
      old_owner_uid,
      new_owner_uid,
      new_owner_nickname,
      gid,
      fnForSucess,
      fnForFail
    ) {
      // 要提交给服务端的参数（详见服务端接口代码或http rest接口文档中的说明）
      var m = {
        old_owner_uid: old_owner_uid,
        new_owner_uid: new_owner_uid,
        new_owner_nickname: new_owner_nickname,
        g_id: gid
      };

      _jsonpFromHttpRestServer(
        MyProcessorConst.PROCESSOR_GROUP_CHAT,
        JobDispatchConst.LOGIC_GROUP_BASE_MGR,
        SysActionConst.ACTION_APPEND7,
        JSON.stringify(m),
        null,
        "转让群主接口",
        fnForSucess,
        fnForFail,
        true
      );
    },

    /**
     * 【接口1016-25-8】查询群基本信息的接口调用.
     *
     * @param gid 查询的群id
     * @param myUserId 非必须参数，如果本参数不为空，则表示要同时把”我“在该群中的昵称给查出来，否则不需要查
     */
    submitGetGroupInfoToServer: function (
      gid,
      myUserId,
      fnForSucess,
      fnForFail
    ) {
      // 要提交给服务端的参数（详见服务端接口代码或http rest接口文档中的说明）
      var m = {
        gid: gid,
        my_user_id: myUserId
      };

      _jsonpFromHttpRestServer(
        MyProcessorConst.PROCESSOR_GROUP_CHAT,
        JobDispatchConst.LOGIC_GROUP_QUERY_MGR,
        SysActionConst.ACTION_APPEND2,
        JSON.stringify(m),
        null,
        "查询群信息接口",
        fnForSucess,
        fnForFail,
        true
      );
    },

    /**
     * 【接口1016-24-26】解散群（仅开放给群主）接口调用.
     *
     * @param owner_uid 群主uid
     * @param gid 将要被解散的群
     * @return DataFromServer中sucess参数：true表示本次接口成功完成、否则表失败，
     * returnValue：1 表示更新成功，否则失败（其中2表示解散发起人已不是群主，本次解散失败）。具体返回值详见接口文档！
     */
    submitDismissGroupToServer: function (
      owner_uid,
      owner_nickname,
      gid,
      fnForSucess,
      fnForFail
    ) {
      // 要提交给服务端的参数（详见服务端接口代码或http rest接口文档中的说明）
      var m = {
        owner_uid: owner_uid,
        owner_nickname: owner_nickname,
        g_id: gid
      };

      _jsonpFromHttpRestServer(
        MyProcessorConst.PROCESSOR_GROUP_CHAT,
        JobDispatchConst.LOGIC_GROUP_BASE_MGR,
        SysActionConst.ACTION_APPEND8,
        JSON.stringify(m),
        null,
        "解散群接口",
        fnForSucess,
        fnForFail,
        true
      );
    },

    /**
     * 【接口1016-24-8】修改群名称接口调用.
     *
     * @param group_name 本次要修改成的新群名
     * @param gid 被修改的群id
     * @param modify_by_uid 修改者的uid
     * @param modify_by_nickname 修改者的昵称
     * @return DataFromServer中sucess参数：true表示本次接口成功完成、否则表失败，
     * returnValue：1 表示更新成功，否则失败。具体返回值详见接口文档！
     */
    submitGroupNameModifiyToServer: function (
      group_name,
      gid,
      modify_by_uid,
      modify_by_nickname,
      fnForSucess,
      fnForFail
    ) {
      // 要提交给服务端的参数（详见服务端接口代码或http rest接口文档中的说明）
      var m = {
        group_name: group_name,
        gid: gid,
        modify_by_uid: modify_by_uid,
        modify_by_nickname: modify_by_nickname
      };

      _jsonpFromHttpRestServer(
        MyProcessorConst.PROCESSOR_GROUP_CHAT,
        JobDispatchConst.LOGIC_GROUP_BASE_MGR,
        SysActionConst.ACTION_APPEND2,
        JSON.stringify(m),
        null,
        "修改群名称接口",
        fnForSucess,
        fnForFail,
        true
      );
    },

    /**
     * 【接口1016-24-9】修改"我"的群昵称接口调用.
     *
     * @param nickname_ingroup 新的群内昵称
     * @param gid 我所在的群id
     * @param user_uid 被修改的用户uid
     * @return DataFromServer中sucess参数：true表示本次接口成功完成、否则表失败，
     * returnValue：1 表示更新成功，否则失败。具体返回值详见接口文档！
     */
    submitGroupNickNameModifiyToServer: function (
      nickname_ingroup,
      gid,
      user_uid,
      fnForSucess,
      fnForFail
    ) {
      // 要提交给服务端的参数（详见服务端接口代码或http rest接口文档中的说明）
      var m = {
        nickname_ingroup: nickname_ingroup,
        gid: gid,
        user_uid: user_uid
      };

      _jsonpFromHttpRestServer(
        MyProcessorConst.PROCESSOR_GROUP_CHAT,
        JobDispatchConst.LOGIC_GROUP_BASE_MGR,
        SysActionConst.ACTION_APPEND3,
        JSON.stringify(m),
        null,
        "修改群昵称接口",
        fnForSucess,
        fnForFail,
        true
      );
    },

    /**
     * 【接口1016-24-22】修改群公告接口调用.
     *
     * @param g_notice 新的公告
     * @param g_notice_updateuid 本次公告修改人
     * @param gid 被修改的群id
     * @return DataFromServer中sucess参数：true表示本次接口成功完成、否则表失败，
     * returnValue：1 表示更新成功，否则失败。具体返回值详见接口文档！
     */
    submitGroupNoticeModifiyToServer: function (
      g_notice,
      g_notice_updateuid,
      gid,
      fnForSucess,
      fnForFail
    ) {
      // 要提交给服务端的参数（详见服务端接口代码或http rest接口文档中的说明）
      var m = {
        g_notice: g_notice,
        g_notice_updateuid: g_notice_updateuid,
        g_id: gid
      };

      _jsonpFromHttpRestServer(
        MyProcessorConst.PROCESSOR_GROUP_CHAT,
        JobDispatchConst.LOGIC_GROUP_BASE_MGR,
        SysActionConst.ACTION_APPEND4,
        JSON.stringify(m),
        null,
        "修改群公告接口",
        fnForSucess,
        fnForFail,
        true
      );
    }
  };

  window.RBChatRestHelper = restHelper;
  window.$store.commit('user/upRBChatRestHelperStatus', true)

})();
