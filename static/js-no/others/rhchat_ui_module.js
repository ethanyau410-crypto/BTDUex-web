
/**
 * Created by Sara on 18-11-7.
 */

/**
 * 整个IM主窗体UI模块（是一个windows范围内的全局对象）。
 */
// var isconsole = localStorage.getItem("console") || "";

var RBChatMainWindowUI = (function () {
  // 构造器（相当于java里的构造方法）
  var UIModule1 = function (argument) {
    //var hasSwitchedToOffline = false;   // 当前UI是否已切到“已结束”的用户列表上
    this.imWindowOpen = false; // true表示本im组件的功能窗口是否处理显示（打开）状态，否则表示处于hide状态
    this.imWindowMini = true; // true表示默认的IM窗口目前处于最小化状态，否则表示最大化状态

    // 设置按钮
    this.$setupBtn = $("#im-panel-header-setup");
  };

  UIModule1.prototype.init = function () {
    this.initMoveIMWindow();
    this.initCloseIMWindow();
    this.initMaxOrMiniIMWindow();
    this.initMsgToneSetup();
    this.initSwitchUserListTabsUI();
    this.initSetupButtonEvent();
  };

  /**
   * 初始化打开/关闭IM窗口的事件处理。
   */
  UIModule1.prototype.initCloseIMWindow = function () {
    var that = this;

    $("#im-panel-header-operation-close").click(function () {
      $("#kchat-im-panel").hide();
      that.imWindowOpen = false;
    });

    $("#im-header-notification-menu-imbtn").click(function () {
      $("#kchat-im-panel").toggle();

      that.imWindowOpen = !that.imWindowOpen;
      // 如果窗口当是由关到开的状态改变，则要清除header上的新消息通知
      if (that.imWindowOpen) {
        that.setHeaderNotificatonNewMsgHint(false);
      }
    });
  };

  /**
   * 初始化最大化/最小化IM窗口的事件处理。
   */
  UIModule1.prototype.initMaxOrMiniIMWindow = function () {
    var toMaxBtnObj = $("#im-panel-header-operation-open");
    var toMiniBtnObj = $("#im-panel-header-operation-mini");
    var imWindowObj = $("#kchat-im-panel");

    var that = this;

    toMaxBtnObj.click(function () {
      toMiniBtnObj.show();
      toMaxBtnObj.hide();
      imWindowObj.addClass("ui-draggable-disabled expand");
      //imWindowObj.css({"top":"0"});
      imWindowObj.removeAttr("style"); // 清除拖动时可能的遗留style，不然不能正确显示哦

      that.imWindowMini = false;
    });

    toMiniBtnObj.click(function () {
      toMiniBtnObj.hide();
      toMaxBtnObj.show();
      imWindowObj.removeClass("ui-draggable-disabled expand");
      imWindowObj.removeAttr("style"); // 清除拖动时可能的遗留style，不然不能正确显示哦

      that.imWindowMini = true;
    });
  };

  /**
   * 初始化“声音提配”设置按钮的事件处理。
   *
   * @since 1.5
   */
  UIModule1.prototype.initMsgToneSetup = function () {
    var isOnBtnObj = $("#im-panel-header-operation-audioswitch-ison");
    var isOffBtnObj = $("#im-panel-header-operation-audioswitch-isoff");

    // 先初始化两个按钮的可见性
    var isOn = RBChatUtils.isMsgToneOpenFromCookie();
    if (isOn) {
      isOnBtnObj.show();
      isOffBtnObj.hide();
    } else {
      isOnBtnObj.hide();
      isOffBtnObj.show();
    }

    isOnBtnObj.click(function () {
      isOffBtnObj.show();
      isOnBtnObj.hide();
      RBChatUtils.setMsgToneOpenToCookie(false);
      RBChatToastHelper.showToast_OK("提示音已关", null);
    });

    isOffBtnObj.click(function () {
      isOffBtnObj.hide();
      isOnBtnObj.show();
      RBChatUtils.setMsgToneOpenToCookie(true);
      RBChatToastHelper.showToast_OK("提示音已开", null);
    });
  };

  /**
   * 初始化IM窗口的拖动事件处理。
   */
  UIModule1.prototype.initMoveIMWindow = function () {
    var that = this;

    var clicked = "Nope.";
    var mausx = "0";
    var mausy = "0";
    var winx = "0";
    var winy = "0";
    var difx = mausx - winx;
    var dify = mausy - winy;

    $("#kchat-im-panel").mousemove(function (event) {
      mausx = event.pageX;
      mausy = event.pageY;
      winx = $("#kchat-im-panel").offset().left;
      winy = $("#kchat-im-panel").offset().top;
      if (clicked == "Nope.") {
        difx = mausx - winx;
        dify = mausy - winy;
      }

      var newx =
        event.pageX -
        difx -
        $("#kchat-im-panel")
          .css("marginLeft")
          .replace("px", "");
      var newy =
        event.pageY -
        dify -
        $("#kchat-im-panel")
          .css("marginTop")
          .replace("px", "");

      // 只在当im窗口处于最小时状态时才允许拖动
      if (that.imWindowMini)
        $("#kchat-im-panel").css({ top: newy, left: newx });
    });

    $("#im-panel-header").mousedown(function (event) {
      clicked = "Yeah.";
    });
    $("#kchat-im-panel").mouseup(function (event) {
      clicked = "Nope.";
    });
    $("#kchat-im-panel").mouseout(function (event) {
      clicked = "Nope.";
    });
  };

  /**
   * 初始化主界面左侧用户列表顶端的tab标签切换事件处理。
   */
  UIModule1.prototype.initSwitchUserListTabsUI = function () {
    var that = this;

    // 取出所有的子tab对象（就是nav下的所有<a>元素）
    var $allUserListTabs = $("nav.kchat-im-panel-userlist-nav a");
    if ($allUserListTabs) {
      // 循环为每一个tab添加点击事件
      for (var i = 0; i < $allUserListTabs.length; i++) {
        var $tabCell = $($allUserListTabs[i]);

        // 点击事件
        $tabCell.click(function () {
          //alert('点击的是$(this).attr='+($(this).attr('data'))
          //    +', this.json='+JSON.stringify(this)
          //    +', $(this).json='+JSON.stringify($(this)));

          /** 第一步：先设置tab的选中状态 */
          // 先其它其它tab的选中状态（jquery对象支持对一个数组的所有
          // 元素进行设置，所以最简单的办法就是给数据所有对象取消选中状态）
          $allUserListTabs.removeClass("active");
          // 设置当前tab为选中状态（注意：this为JS原先DOM对象，而$(this)才
          // 是jQuery对象，因为这个点击事件是由JS自已的事件机制调用，跟jQuery
          // 无关，所以这个this就是原生DOM而非jQuery对象）
          $(this).addClass("active");

          // 取出各tab存放于tabident属性的标识值（用于区分当前点击的到底是什么tab嘛）
          var tabident = $(this).attr("tabident");

          //alert('tabindex='+tabindex);

          /** 第二步：再设置各tab对应列表UI的显示，以及选中tab后要额外做的事（即调用disSelect... 方法） */
          // 先简单的调用此id通配符方式来隐藏列表ui（这样方便，省的要一个一个判断哪个列表当前处
          // 于已显示状态并设置不隐藏，下面具体的tab判断代码会具体再设置要显示哪个列表ui）
          $("div[id^=im-panel-userlist-wrap-]").hide(); // 查出以此id为开头的所有对象

          // 如果点击的是“消息”tab
          if (tabident == 0) {
            // 注意：因取出的tabident是字符串，此处不能用===判断哦
            $("#im-panel-userlist-wrap-alarms").show();
            that.didSelectAlarmsTab();
          } else if (tabident == 1) {
            $("#im-panel-userlist-wrap-roster").show();
            that.didSelectRosterTab();
          } else if (tabident == 2) {
            $("#im-panel-userlist-wrap-groups").show();
            that.didSelecGroupsTab();
          }
        });
      }
    }
  };

  /**
   * 为设置按钮增加点击事件处理。设置按钮子菜单
   */
  UIModule1.prototype.initSetupButtonEvent = function () {
    // 弹出菜单层根div
    var $setupPopup = $("#im-panel-header-setup-popup");
    // 各菜单项对象
    //var menuItem1Obj = $('#im-panel-header-setup-popup-action-version');
    var menuItem2Obj = $("#im-panel-header-setup-popup-action-about");
    var menuItem3Obj = $("#im-panel-header-setup-popup-action-help");
    var menuItem4Obj = $("#im-panel-header-setup-popup-action-modifypsw");
    var menuItem5Obj = $("#im-panel-header-setup-popup-action-exit");

    // 点击设置按钮的事件处理
    this.$setupBtn.click(function (event) {
      $setupPopup.toggle();
      event.stopPropagation(); //阻止冒泡（否则事件传递到body后，立即又被hide了）
    });

    // 点击空白处的事件处理（希望点空白，能自动隐藏菜单层的显示）
    $("body").click(function (event) {
      $setupPopup.hide();
    });

    //// 各菜单项的点击事件
    //menuItem1Obj.click(function (){
    //    alert('1');
    //    $setupPopup.hide();
    //});
    menuItem2Obj.click(function () {
      RBChatDialogHelper.showAboutDialog();
      $setupPopup.hide();
    });
    menuItem3Obj.click(function () {
      window.open("http://www.52im.net/forum-115-1.html", "_blank");
      $setupPopup.hide();
    });
    menuItem4Obj.click(function () {
      RBChatDialogHelper.showPasswordEdit();
      $setupPopup.hide();
    });
    menuItem5Obj.click(function () {
      RBChatMainUI.doLogout();
      $setupPopup.hide();
    });
  };

  //UIModule.prototype.isIMWindowOpen = function(){
  //    return this.imWindowOpen;
  //};

  // 用户点击切到“消息”tab后要做的事
  UIModule1.prototype.didSelectAlarmsTab = function () {
    // 无条件取消tab ui上显示的新消息未读提示红点点
    this.setAlarmsUIHasMsg(false);

    // 切换到本tab时，首先刷新列表中item的选中ui选中样式显示（根据“好友”、“群组”列表里的item选中内容保持一致！）.
    RBChatAlarmsUI.refreshAlarmItemSelectedUI();
  };

  // 用户点击切到“好友”tab后要做的事
  UIModule1.prototype.didSelectRosterTab = function () {
    // 切换到本tab时，首先刷新列表中好友的选中ui选中样式显示（跟首页“消息”里的item选中内容保持一致！）
    RBChatRosterUI.refreshFriendItemSelectedUI();
  };

  // 用户点击切到“群组”tab后要做的事
  UIModule1.prototype.didSelecGroupsTab = function () {
    // 切换到本tab时，首先刷新列表中群组的选中ui选中样式显示（跟首页“消息”里的item选中内容保持一致！）
    RBChatGroupsUI.refreshGroupItemSelectedUI();
  };

  /**
   * 首页“消息”的tab是否处于可见状态。
   *
   * @returns {String|false|null|*|jQuery} true表示处于可见状态，否则不可见（已切换到别的tab上了）
   */
  UIModule1.prototype.isAlarmsTabSelected = function () {
    return $("#im-panel-userlist-nav-alarms").is(".active"); //.is(":visible");
  };

  /**
   * 设置或取消header处的新消息提示（提示只发生在im窗口处于关闭时）。
   *
   * @param show
   */
  UIModule1.prototype.setHeaderNotificatonNewMsgHint = function (show) {
    var obj = $("#im-header-notification-menu-imbtn-newmsg");
    if (obj) obj.remove();

    if (show && !this.imWindowOpen) {
      $("#im-header-notification-menu-imbtn").append(
        '<span id="im-header-notification-menu-imbtn-newmsg" class="msg-normal new-msg"></span>'
      );
    }
  };

  /**
   * 设置或取消设置首页“消息”列表的ui上显示的新消息提示红点点。
   *
   * @param has true表示显示红点点，否则表示取消息显示
   */
  UIModule1.prototype.setAlarmsUIHasMsg = function (has) {
    var uiObj = $("#im-panel-userlist-nav-alarms");

    // 以下代码逻辑可以实现可见与取消可见，但没有一闪一闪动画效果
    //if(has){
    //    uiObj.addClass('has-msg new-msg');
    //}
    //else{
    //    uiObj.removeClass('has-msg new-msg');
    //}

    // 以下代码逻辑看起来有点啰嗦，但一删除一aa，目的就是为了实现一闪一闪动画效果
    // （而用setTimeout的目的，就是为了避免remove后立即add的话，浏览器并不能执行动画效果）
    if (uiObj) uiObj.removeClass("has-msg new-msg");
    setTimeout(function () {
      if (has) {
        uiObj.addClass("has-msg new-msg");
      }
    }, 50);
  };

  /**
   * 在IM主面板面上显示Alert信息。
   *
   * @param txt
   * @param iSucess true表显示的是绿色样式的提示信息，否则显示的是红色的警示样式信息
   */
  UIModule1.prototype.showIMPanelAlert = function (txt, iSucess) {
    var alertDivObj = $("#im-panel-header-alert");
    var alertContentObj = $("#im-panel-header-alert_content");

    if (iSucess) {
      alertDivObj.removeClass("warning");
      alertDivObj.addClass("success");
    } else {
      alertDivObj.removeClass("success");
      alertDivObj.addClass("warning");
    }

    alertContentObj.text(txt);
    alertDivObj.show();

    // 延时关闭
    setTimeout(function () {
      alertDivObj.hide();
    }, 6000);
  };

  // 新建本模块对象
  var thisModule = new UIModule1();
  // 调用初始化方法
  thisModule.init();

  return thisModule; // 此种方式用于构造器的方式
})();

/**
 * 本地用户信息显示UI模块（即主界面左上角那一块的UI显示封装）（是一个windows范围内的全局对象）。
 */
var RBChatLocalUserUI = (function () {
  // 构造器（相当于java里的构造方法）
  var UIModule2 = function (argument) {
    // 本地用户头像的Img对象
    this.$avatarImg = $("#im-panel-header-user-avatar");
    // 昵称ui组件
    this.$nickname = $("#im-panel-header-user-showname");
    // 个人签名ui组件
    this.$whatsUp = $("#im-panel-header-user-whatsup");
  };

  /**
   * 本封装对象的所有初始化动作，放在本函数中执行。
   */
  UIModule2.prototype.init = function () {
    this.initClickShowLocalInfoEvent();
    this.initClickEditWhatsupEvent();
  };

  /**
   * 点击显示本地用户信息的事件处理。
   */
  UIModule2.prototype.initClickShowLocalInfoEvent = function () {
    var fun = function (event) {
      // 读取本地用户信息
      var localUserInfo = LocalUserInfo.getObj();
      // 显示之
      if (localUserInfo) {
        RBChatDialogHelper.showUserInfo(localUserInfo);
      }
    };

    // 点击本地用户的头像
    $("#im-panel-header-user-avatar-parent").click(fun);
    // 点击用本地用户的昵称
    $("#im-panel-header-user-showname").click(fun);
  };

  /**
   * 点击本地用户的个性签名的事件处理。
   */
  UIModule2.prototype.initClickEditWhatsupEvent = function () {
    var fun = function (event) {
      RBChatDialogHelper.showLocalUserWhatsupEdit();
    };

    // 点击个性签名
    this.$whatsUp.click(fun);
  };

  /**
   * 刷新UI的数据内容显示：头像，签名 （不需要）。
   */
  UIModule2.prototype.refresh = function () {
    // isconsole && console.log("7.2.4  执行RBChatLocalUserUI.refresh() 刷新UI的数据内容显示");
    // 读取本地用户信息
    var localUserInfo = LocalUserInfo.getObj();

    if (localUserInfo) {
      // 显示本地用户头像图片
      //this.$avatarImg.attr('src',RBChatUtils.getUserAvatarDownloadURL(localUserInfo.user_uid, true));
      this.refreshAvatarImage();

      // 显示昵称
      this.$nickname.text(localUserInfo.nickname);
      this.$nickname.attr("title", localUserInfo.nickname);

      var whatsUpShow = localUserInfo.whatsUp
        ? localUserInfo.whatsUp
        : "编辑个性签名";
      this.$whatsUp.text(whatsUpShow);
      this.$whatsUp.attr("title", "[个性签名] " + whatsUpShow);
    }
  };

  /**
   * 单独刷新用户头像图片的显示（比如：用户上传了新头像完成后）。
   */
  UIModule2.prototype.refreshAvatarImage = function () {
    // 读取本地用户信息
    var localUserInfo = LocalUserInfo.getObj();
    if (localUserInfo) {
      // 显示本地用户头像图片
      this.$avatarImg.attr(
        "src",
        RBChatUtils.getUserAvatarDownloadURL(localUserInfo.user_uid, true)
      );
    }
  };

  /**
   * 刷新本地用户的在线状态UI显示。
   */
  UIModule2.prototype.refreshOnlineStatus = function () {
    var currentStatusOBJ = $("#im-panel-header-user-status");

    if (IMSDK.isOnline()) {
      currentStatusOBJ.removeClass("offline");
      currentStatusOBJ.addClass("online");
      currentStatusOBJ.attr("title", "在线状态：[在线]");
    } else {
      currentStatusOBJ.removeClass("online");
      currentStatusOBJ.addClass("offline");
      currentStatusOBJ.attr("title", "在线状态：[已离线]");
    }
  };

  /**
   * 刷新主界面左下角网络连接状态UI显示。
   */
  UIModule2.prototype.refreshConnectionStatus = function () {
    var currentStatusOBJ = $("#im-panel-userlist-bottom");
    var destOBJ = $("#im-panel-userlist-bottom-imnetworkstatusdesc");

    if (IMSDK.isOnline()) {
      currentStatusOBJ.removeClass("im-panel-userlist-bottom_warn");
      currentStatusOBJ.addClass("im-panel-userlist-bottom_ok");
      currentStatusOBJ.attr("title", "网络连接：[连接正常]");
      // destOBJ.text("通信正常");
      // isconsole && console.log("---------通信正常------------");
      window.$store.commit("user/saveImSocketStatus", true);
    } else {
      currentStatusOBJ.removeClass("im-panel-userlist-bottom_ok");
      currentStatusOBJ.addClass("im-panel-userlist-bottom_warn");
      currentStatusOBJ.attr("title", "网络连接：[已断开]");
      // destOBJ.text("连接已断开");
      // isconsole && console.log("---------连接已断开------------");
      window.$store.commit("user/saveImSocketStatus", false);
    }
  };

  UIModule2.prototype.setConnectionStatusIconLight = function (isLight) {
    var obj = $("#im-panel-userlist-bottom-imnetworkstatusicon");

    if (isLight) obj.addClass("light");
    else obj.removeClass("light");
  };

  // 新建本模块对象
  var thisModule = new UIModule2();
  // 调用初始化方法
  thisModule.init();

  return thisModule; // 此种方式用于构造器的方式
})();

/**
 * 好友列表UI模块（是一个windows范围内的全局对象）。
 */
var RBChatRosterUI = (function () {
  // 构造器（相当于java里的构造方法）
  var UIModule3 = function (argument) {
    // 添加好友按钮
    this.$addFriendBtn = $("#im-panel-userlist-wrap-roster-addfriend");

    // 没有数据时显示的空数据提示ui根对象
    this.$emptyUIRoot = $("#kchat-im-panel-userlist-empty-roster");
    // 有数据时正常显示数据的ui根对象
    this.$notEmptyUIRoot = $("#kchat-im-panel-userlist-roster");
  };

  /**
   * 本封装对象的所有初始化动作，放在本函数中执行。
   */
  UIModule3.prototype.init = function () {
    this.initButtonsEvent();
  };

  /**
   * 为按钮增加点击事件处理。
   */
  UIModule3.prototype.initButtonsEvent = function () {
    // 点击添加好友按钮的事件处理
    this.$addFriendBtn.click(function (event) {
      // 显示查找用户对话框
      RBChatDialogHelper.showQueryUserForm();
      event.stopPropagation(); //阻止冒泡
    });
  };

  UIModule3.prototype.reloadFromCache = function () {
    this.refreshListUI(RosterProvider.getRosterData());
  };

  /**
   * 用新的好友列表数据刷新列表的ui显示。
   *
   * @param reeObjs 使用新的RosterElementEntity对象数组，来刷新列表UI
   */
  UIModule3.prototype.refreshListUI = function (reeObjs) {
    // 先清空显示
    this.clear();

    // 再用新的数据构建列表ui
    if (reeObjs && reeObjs.length > 0) {
      for (var i = 0; i < reeObjs.length; i++) {
        var ree = reeObjs[i];
        this.addOrUpdate(ree, false);
      }
    }

    // 刷新当前好友数量的UI显示，并决定内容面板的显示与否
    this.refreshRosterItemCountShow();
  };

  UIModule3.prototype.clear = function () {
    // 清空列表ui显示内容
    this.$notEmptyUIRoot.empty();
  };

  /**
   * 指定uid好友是否已经存在于ui中。
   *
   * @param uid 好友的uid
   * @returns {boolean} true表示已存在，否则不存在
   */
  UIModule3.prototype.existsItem = function (uid) {
    var $itemObj = $("#roster_li_uid_" + uid);

    // 因为jquery取元素函数返回的结果是以数组形式返回的
    if ($itemObj.length > 0) return true;

    return false;
  };

  /**
   * 插入或更新一个好友item。
   *
   * @param ree
   * @param toFirst true表示：插入到所有元素的前面（作为第1个）、或更新完成后移到首位，false：表示插入到尾部或者更新完成后不进行位置移动
   * @return boolean true表示本次插入之前此item不存在，否则本次是update而不是全新insert
   */
  UIModule3.prototype.addOrUpdate = function (ree, toFirst) {
    var uid = ree.user_uid;
    if (this.existsItem(uid)) {
      RBChatUtils.logToConsole(
        "【好友列表-addOrUpdate】uid=" + uid + "的item已存在【YES】。"
      );

      // 已存在则更新之
      // > 你可以在此实现已存在item的内容更新逻辑（如果需要的话）

      if (toFirst) this.moveToFirst(uid);

      return false;
    } else {
      RBChatUtils.logToConsole(
        "【好友列表-insertOrUpdate】uid=" + uid + "的item不存在【NO】！"
      );

      // 不存在则新插入之
      this.add(ree, toFirst);

      return true;
    }
  };

  /**
   * 将指定的好友item移动到首位。
   *
   * @param uid
   */
  UIModule3.prototype.moveToFirst = function (uid) {
    var $itemObj = $("#roster_li_uid_" + uid);

    // 因为jquery取元素函数返回的结果是以数组形式返回的
    if ($itemObj.length > 0) {
      // 将此元素移到父对象中的第1个
      $itemObj.prependTo(this.$notEmptyUIRoot);
    }
  };

  /**
   * 添加一个好友item到ui上。
   *
   * @param ree RosterElementEntity对象（详见：http://docs.52im.net/extend/docs/api/rainbowchatserver4_pro
   *                          /com/x52im/rainbowchat/http/logic/dto/RosterElementEntity.html）
   * @param toFirst true 表示添加到列表最前面，否则添加到尾部（不传本参数则默认表示加到列表尾部）
   */
  UIModule3.prototype.add = function (ree, toFirst) {
    var uid = ree.user_uid;
    var nickname = ree.nickname;
    var avartarFileName = ree.userAvatarFileName;
    var whatsup = ree.whatsUp;
    var hasAvatar = !RBChatUtils.isStringEmpty(avartarFileName);
    var hasWhatsup = !RBChatUtils.isStringEmpty(whatsup);

    var contentToShow1 = hasWhatsup ? "[签名] " + whatsup : "UID：" + uid;
    var contentToShow2 = hasWhatsup ? "[个人签名] " + whatsup : "UID：" + uid;

    var that = this;

    // 准备好好友的html
    var html =
      "<li id='roster_li_uid_" +
      uid +
      "'  title='UID: " +
      uid +
      "' im-date='" +
      uid +
      "'>" +
      "       <div>" +
      "            <a class='top-tag' title='Current Tag'></a>" +
      "            <a class='close' title='删除好友' id='roster_del_uid_" +
      uid +
      "'></a>" +
      "            <div class='avatar-source human'>" +
      (hasAvatar
        ? "<img src='" + RBChatUtils.getUserAvatarDownloadURL(uid, true) + "'>"
        : "") +
      "                 <span id='roster_li_unreadflag_" +
      uid +
      "' class='im-left-unreadmsg-flagnum' style='display:none;'>0</span>" +
      "            </div>" +
      "            <div class='info'>" +
      "              <h4 id='roster_li_nickname_" +
      uid +
      "'>" +
      nickname +
      "</h4>" +
      "              <p>" +
      "                  <img class='smallreddot' src='../../images/roster_list_item_reddot_icon2.png'>" +
      "                  <span id='roster_li_content_" +
      uid +
      "' title='" +
      contentToShow2 +
      "'>" +
      contentToShow1 +
      "</span>" +
      "              </p>" +
      "            </div>" +
      "        </div>" +
      "   </li>";

    // 添加到好友列表
    if (toFirst) {
      this.$notEmptyUIRoot.prepend(html);
    } else {
      this.$notEmptyUIRoot.append(html);
    }

    // 为该好友的“删除”图标添加点击事件
    $("#roster_del_uid_" + uid).click(function () {
      // 执行“删除”操作
      that.deleteWithConfirm(uid, nickname);
      //阻止点击事件继续冒泡（防止点击删除图标的同时，又触发selectItem事件的处理，感觉不够爽）
      event.stopPropagation();
    });

    // item点击事件
    $("#roster_li_uid_" + uid).click(function () {
      // 取出uid值
      //var vid = $("#online_li_vid_"+visitorId).attr('im-date');

      // 设置选中（即打开聊天界面）
      that.selectedFriend(uid);
      RBChatChattingContentPaneUI.showRightChatContent();
      RBChatChattingContentPaneUI.scrollToBottom4IM();
      //alert('打开好友的聊天界面功能稍后实现！！！');
    });

    // 刷新当前好友数量的UI显示，并决定内容面板的显示与否
    this.refreshRosterItemCountShow();

    RBChatUtils.logToConsole(
      "【好友列表UI处理】好友" + uid + "已插入到列表UI中。【OK】"
    );
  };

  /**
   * 带有确认对话框的删除指定uid好友实现函数（包括从UI上删除，并提交服务端进行数据库的数据删除）。
   *
   * @param uid
   * @param nickname
   */
  UIModule3.prototype.deleteWithConfirm = function (uid, nickname) {
    //// 利用对话框返回的值 （true 或者 false）
    //if (confirm("确定要删除好友\""+nickname+"\"吗？")) {
    //    this.delete(uid);
    //}

    var that = this;

    // 对话框id，为了防止全局取id对象发生冲突，建议必须使用
    var dialogId = RBChatDialogHelper.nextDialogId();
    // 点击确认按钮要执行的回调函数
    var fn_submitCallback = function () {
      RBChatDialogHelper.closeDialog(dialogId);
      that.delete(uid);
    };

    // 显示确认对话框
    RBChatDialogHelper.showConfrimDialog(
      "确认提示",
      "确认删除",
      '此操作也会同时删除与该好友的所有聊天记录，确定要删除好友"' +
      nickname +
      '"吗？',
      dialogId,
      fn_submitCallback
    );
  };

  /**
   * 删除指定uid的好友（包括从UI上删除，并提交服务端进行数据库的数据删除）。
   *
   * @param uid
   */
  UIModule3.prototype.delete = function (uid) {
    var that = this;

    var localUserUid = LocalUserInfo.getObj().user_uid;
    var selectedFriendUid = uid;

    // 通过rest接口获取好友列表数据
    RBChatRestHelper.submitDeleteFriendToServer(
      localUserUid,
      selectedFriendUid,

      // 服务端好友关系数据删除成功
      function (returnValue) {
        // 从好友列表UI中移除
        $("#roster_li_uid_" + uid).remove();
        // 将他的个人信息从好友列表的JS缓存中移除
        RosterProvider.remove(RosterProvider.getIndex(uid));

        // 从JS缓存中移除与指定用户的所有聊天数据
        SingleChattingCache.removeChatCache(uid);

        // 并尝试删除首页“消息”列表中与此人的item
        RBChatAlarmsUI.deleteItem(AlarmMessageType.reviceMessage, uid);

        // 刷新当前好友数量的UI显示，并决定内容面板的显示与否
        that.refreshRosterItemCountShow();

        // 删除成功的信息提示
        RBChatToastHelper.showToast_OK("删除成功", null);
      },
      // 服务端好友关系数据删除失败
      function (errorThrownStr) {
        //alert('好友删除失败，原因是：'+errorThrownStr);
        RBChatDialogHelper.showAlertDialog_WARN(
          "删除失败",
          "好友删除失败了，请稍后再重试！"
        );
      }
    );
  };

  /**
   * 设置一个好友为选中/聊天状态（并处理相应的数据加载、UI显示等完整逻辑）.
   *
   * 注意：本方法的点击事件处理逻辑跟首页“消息”里的好友聊天item点击处理逻辑是基本
   * 一致的(详见rhchat_ui_module.js的RBChatAlarmsUI对象的selectItem(..)函数)！
   *
   * @param friendUid
   */
  UIModule3.prototype.selectedFriend = function (friendUid) {
    var _selectedAlarmType = RBChatMainUI.getCurrentSelectedAlarmType();
    var _selectecAlarmDataId = RBChatMainUI.getCurrentSelectedAlarmDataId();

    // 如果当前item已经被选中过了，就不需要再次触发selected了
    if (
      _selectedAlarmType != -1 &&
      _selectedAlarmType === AlarmMessageType.reviceMessage &&
      _selectecAlarmDataId &&
      friendUid &&
      _selectecAlarmDataId === friendUid
    ) {
      // isconsole && console.log(
      //   "【好友列表选中】当前item已处于selected状态，无需再次触发selected处理(当前_selectedAlarmType=" +
      //   _selectedAlarmType +
      //   " | _selectecAlarmDataId=" +
      //   _selectecAlarmDataId +
      //   ", 将上将要选中的friendUid=" +
      //   friendUid +
      //   ")"
      // );

      // ui上显示为选中样式
      //$("#alarms_li_"+_selectedAlarmType+"_"+_selectecAlarmDataId).addClass("active");
    } else {
      // 本条设置选中前，如果之前已经有选中，则应首先取消此item的“选中”ui样式
      // 条件：即当_currentChattingUserId不为空且不为'N/A'时即表示是有效的选中
      // 说明：此处的'N/A'是由removeOnlineVisitor时设置，详见对应代码处的注释。
      if (
        _selectedAlarmType != -1 &&
        _selectecAlarmDataId &&
        _selectecAlarmDataId !== "N/A"
      ) {
        $("#roster_li_uid_" + _selectecAlarmDataId).removeClass("active");

        // 保存聊天文本输入框中未发出的内容为草稿
        var draft = RBChatChattingContentPaneUI.getInputContent();
        if (!RBChatChattingContentPaneUI.isInputContentEmpty()) {
          // 保存
          MessagesDraftCache.putDraft(
            _selectedAlarmType,
            _selectecAlarmDataId,
            draft
          );
          // 清空输入框
          RBChatChattingContentPaneUI.clearInputContent();
          // 首页“消息”的对应item上，更新显示内容为“[草稿]。。。。”
          RBChatAlarmsUI.setDraftShow(
            _selectedAlarmType,
            _selectecAlarmDataId,
            draft
          );
        }
      }

      // 设置当前id为最新选中的DOM id
      _selectedAlarmType = AlarmMessageType.reviceMessage; // 好友聊天，对应的首页“消息”类型默认就是这个
      _selectecAlarmDataId = friendUid;
      RBChatMainUI.setCurrentSelectedAlarm(
        _selectedAlarmType,
        _selectecAlarmDataId
      );

      // isconsole && console.log(
      //   "【好友列表选中】您当前点击（选中）的好友是friendUid=" + friendUid
      // );

      // ui上显示为选中样式
      $("#roster_li_uid_" + friendUid).addClass("active");

      // 恢复聊天文本输入框中未发出的草稿内容
      if (
        MessagesDraftCache.containsDraft(
          _selectedAlarmType,
          _selectecAlarmDataId
        )
      ) {
        // 恢复草稿到输入框
        RBChatChattingContentPaneUI.setInputContent(
          MessagesDraftCache.getDraft(_selectedAlarmType, _selectecAlarmDataId)
        );
        // 清除“草稿”缓存
        MessagesDraftCache.removeDraft(
          _selectedAlarmType,
          _selectecAlarmDataId
        );
        // 清除首页“消息”的对应item上的“[草稿]。。。。”的内容显示
        RBChatAlarmsUI.clearDraftShow(_selectedAlarmType, _selectecAlarmDataId);
      }

      // 输入框获得焦点
      RBChatChattingContentPaneUI.foucusToInputContent();

      // 同时取消首页“消息”item上的未读标识的显示（如果已显示未读标识的话）
      //setOnlineVisitorUnread(visitorId, false);
      RBChatAlarmsUI.resetUnread(_selectedAlarmType, _selectecAlarmDataId);

      // 载入存放在本地JS缓存中的当前visitor的聊天记录
      // RBChatChattingContentPaneUI.loadChatHistoryFromLocalCache(
      //   _selectedAlarmType,
      //   friendUid
      // );

      // 尝试从服务端加载该用户的聊天历史记录
      RBChatChattingContentPaneUI.loadChattingHistoryFromServer(
        _selectedAlarmType,
        friendUid
      );

      // 加载右边的详情查看功能
      RBChatRightDetailUI.showTabsForSelectedAlarm(
        AlarmMessageType.reviceMessage,
        friendUid
      );
    }
    //
    //// just for debug!!!!!!!!!!!!!!!!!
    //SingleChattingCache.showAllCacheForDebug();
  };

  /**
   * 刷新好友item总数的UI显示，并同时决定内容UI的可见性（当Item数为0时显示空UI，否则显示正常的列表UI，提升体验）。
   */
  UIModule3.prototype.refreshRosterItemCountShow = function () {
    var cntUIObj1 = $("#im-panel-userlist-wrap-roster-allcount");
    //var cntUIObj2 = $('#im-panel-userlist-currentuserscount2');

    var cnt = RosterProvider.size();

    if (cnt) {
      cntUIObj1.text(cnt);
      if (this.$notEmptyUIRoot.css("display") == "none") {
        this.$notEmptyUIRoot.show();
      }

      if (this.$emptyUIRoot.css("display") == "block") {
        this.$emptyUIRoot.hide();
      }
      //cntUIObj2.text(cnt);
    } else {
      cntUIObj1.text(0);
      this.$notEmptyUIRoot.hide();
      this.$emptyUIRoot.show();
      //cntUIObj2.text(0);
    }
  };

  /**
   * 刷新列表中好友的选中ui选中样式显示（跟首页“消息”里的item选中内容保持一致！）.
   *
   * 本方法主要用于主界面，左边的主tab列表切换时，即时根据首页“消息”的选中情况，刷新本列表中对应好友的选中样式（不然ui选中样式就不同步了哦）。
   */
  UIModule3.prototype.refreshFriendItemSelectedUI = function () {
    var _selectedAlarmType = RBChatMainUI.getCurrentSelectedAlarmType();
    var _selectecAlarmDataId = RBChatMainUI.getCurrentSelectedAlarmDataId();

    // 将先将所有好友列表的item的ui选中样式清除（也就是#kchat-im-panel-userlist-roster元素的直接子li）
    var $allRosterItems = $("#kchat-im-panel-userlist-roster li");
    $allRosterItems.removeClass("active");

    // 刷新显示对应好友item的选中样式（目的是与首页“消息”里的item选中情况保持同步）
    if (
      _selectedAlarmType === AlarmMessageType.reviceMessage &&
      _selectecAlarmDataId &&
      _selectecAlarmDataId !== "N/A"
    ) {
      $("#roster_li_uid_" + _selectecAlarmDataId).addClass("active");
    }
  };

  // 新建本模块对象
  var thisModule = new UIModule3();
  // 调用初始化方法
  thisModule.init();

  return thisModule; // 此种方式用于构造器的方式
  //return new UIModule3();// 此种方式用于构造器的方式
})();

/**
 * 群组列表UI模块（是一个windows范围内的全局对象）。
 */
var RBChatGroupsUI = (function () {
  // 构造器（相当于java里的构造方法）
  var UIModule3_2 = function (argument) {
    // 创建群组按钮
    this.$createGroupBtn = $("#im-panel-userlist-wrap-groups-creategroup");

    // 没有数据时显示的空数据提示ui根对象
    this.$emptyUIRoot = $("#kchat-im-panel-userlist-empty-groups");
    // 有数据时正常显示数据的ui根对象
    this.$notEmptyUIRoot = $("#kchat-im-panel-userlist-groups");
  };

  /**
   * 本封装对象的所有初始化动作，放在本函数中执行。
   */
  UIModule3_2.prototype.init = function () {
    this.initButtonsEvent();
  };

  /**
   * 为按钮增加点击事件处理。
   */
  UIModule3_2.prototype.initButtonsEvent = function () {
    // 点击添加好友按钮的事件处理
    this.$createGroupBtn.click(function (event) {
      // 显示创建群聊对话框
      RBChatDialogHelper.showCreateGroupDialog();
      // 阻止事件冒泡
      event.stopPropagation();
    });
  };

  UIModule3_2.prototype.reloadFromCache = function () {
    this.refreshListUI(GroupsProvider.getGroupsListData());
  };

  /**
   * 用新的群组列表数据刷新列表的ui显示。
   *
   * @param reeObjs 使用新的GroupEntity对象数组，来刷新列表UI
   */
  UIModule3_2.prototype.refreshListUI = function (reeObjs) {
    // 先清空显示
    this.clear();

    // 再用新的数据构建列表ui
    if (reeObjs && reeObjs.length > 0) {
      for (var i = 0; i < reeObjs.length; i++) {
        var ree = reeObjs[i];
        this.add(ree, false);
      }
    }

    // 刷新当前群聊数量的UI显示，并决定内容面板的显示与否
    // this.refreshGroupsItemCountShow();
  };

  UIModule3_2.prototype.clear = function () {
    // 清空列表ui显示内容
    this.$notEmptyUIRoot.empty();
  };

  /**
   * 添加一个群组item到ui上。
   *
   * @param ree GroupEntity对象（详见：http://docs.52im.net/extend/docs/api/rainbowchatserver4_pro/com/x52im/rainbowchat/http/logic/dto/GroupEntity.html）
   * @param toFirst true 表示添加到列表最前面，否则添加到尾部（不传本参数则默认表示加到列表尾部）
   */
  UIModule3_2.prototype.add = function (ge, toFirst) {
    var gid = ge.g_id;
    var gname = ge.g_name;
    /** 当前群员数 */
    var g_member_count = ge.g_member_count;
    /** 群主uid */
    var g_owner_user_uid = ge.g_owner_user_uid;
    /** 群创建时间 */
    var create_time = ge.create_time;

    //var avartarFileName = ree.userAvatarFileName;
    //var whatsup = ree.whatsUp;
    //var hasAvatar = (!RBChatUtils.isStringEmpty(avartarFileName));
    //var hasWhatsup = (!RBChatUtils.isStringEmpty(whatsup));
    //
    //var contentToShow1 = (hasWhatsup?"[签名] "+whatsup:"UID："+uid);
    //var contentToShow2 = (hasWhatsup?"[个人签名] "+whatsup:"UID："+uid);

    // true表示本地用户就是该群的群主，否则不是
    var localUserIsGroupOwner = GroupsProvider.isGroupOwner(g_owner_user_uid);

    var that = this;

    // 准备好item的html
    var html =
      "<li id='group_li_gid_" +
      gid +
      "' title='GID: " +
      gid +
      "' im-date='" +
      gid +
      "'>" +
      "    <div>" +
      "	<a class='top-tag' title='Current Tag'></a>" +
      "	<div class='avatar-source human'>" +
      "	    <img id='group_li_gavatar_" +
      gid +
      "' src='" +
      RBChatUtils.getGroupAvatarDownloadURL(gid, false) +
      "'>" +
      "	    <img " +
      (localUserIsGroupOwner ? "" : "style='display:none;'") +
      " title='我是该群的群主!' id='li-group-ownerflag_" +
      gid +
      "' class='group-ownerflag' src='../images/groupchat_grous_list_item_owner2.png'>" +
      "	</div>" +
      "	<div class='info'>" +
      "	    <h4><span id='group_li_gname_" +
      gid +
      "'>" +
      gname +
      "</span></h4>" +
      "	    <p>" +
      "		<span>创建于 " +
      create_time +
      "</span>" +
      //"		<img id=\'li-group-silentflag\' src=\'../../images/main_alarms_list_item_icon_notify.png\'>"+
      "	    </p>" +
      "	</div>" +
      "    </div>" +
      "</li>";

    // 添加到群组列表
    if (toFirst) {
      this.$notEmptyUIRoot.prepend(html);
    } else {
      this.$notEmptyUIRoot.append(html);
    }

    // 点击事件
    // $("#group_li_gid_" + gid).click(function() {
    //   // 取出uid值
    //   //var vid = $("#online_li_vid_"+visitorId).attr('im-date');

    //   // 设置选中（即打开聊天界面）
    //   that.selectedGroup(gid);
    //   RBChatChattingContentPaneUI.showRightChatContent();
    //   RBChatChattingContentPaneUI.scrollToBottom4IM();
    //   //alert('打开群组的聊天界面功能稍后实现！！！');
    // });

    // 刷新当前群组数量的UI显示，并决定内容面板的显示与否
    // this.refreshGroupsItemCountShow();

    RBChatUtils.logToConsole(
      "【群组列表UI处理】群组" + gid + "已插入到列表UI中。【OK】"
    );
  };

  /**
   * 更新群名称的UI显示。
   *
   * @param gid 要被更新的群id
   * @param newGroupName 新的群名称
   */
  UIModule3_2.prototype.updateGroupName = function (gid, newGroupName) {
    var gnameItemObj = $("#group_li_gname_" + gid);
    if (newGroupName) {
      gnameItemObj.text(newGroupName);
    }
  };

  /**
   * 更新列表Item中指定群的“群主”标志的可见性。
   *
   * @param gid
   * @param isGroupOwner true表示可见，否则不可见
   */
  UIModule3_2.prototype.updateGroupOwnerFlagShow = function (gid, isGroupOwner) {
    var $obj = $("#li-group-ownerflag_" + gid);
    if (isGroupOwner) {
      $obj.show();
    } else {
      $obj.hide();
    }
  };

  /**
   * 刷新群组头像的显示（此种情况主要用于：群成员变动时，群头像可能已经在服务端重新生成，刷新的目的是为了及时同步显示之）。
   *
   * @param gid
   */
  UIModule3_2.prototype.updateGroupAvatarShow = function (gid) {
    var $avatar = $("#group_li_gavatar_" + gid);
    if ($avatar) {
      $avatar.attr("src", RBChatUtils.getGroupAvatarDownloadURL(gid, true));
    }
  };

  /**
   * 将群组的item从UI列表中删除。
   *
   * @param gid
   */
  UIModule3_2.prototype.deleteItem = function (gid) {
    // 将item从从ui列表上移除
    $("#group_li_gid_" + gid).remove();
  };

  /**
   * 设置一个群组为选中/聊天状态（并处理相应的数据加载、UI显示等完整逻辑）.
   *
   * 注意：本方法的点击事件处理逻辑跟首页“消息”里的群组聊天item点击处理逻辑是基本
   * 一致的(详见rhchat_ui_module.js的RBChatAlarmsUI对象的selectItem(..)函数)！
   *
   * @param gid
   */
  //拿到群组g_id
  UIModule3_2.prototype.selectedGroup = function (gid) {
    var _selectedAlarmType = RBChatMainUI.getCurrentSelectedAlarmType();
    var _selectecAlarmDataId = RBChatMainUI.getCurrentSelectedAlarmDataId();

    // isconsole && console.log("222_selectedAlarmType", _selectedAlarmType);
    // isconsole && console.log("222_selectecAlarmDataId", _selectecAlarmDataId);

    // 如果当前item已经被选中过了，就不需要再次触发selected了
    // if (
    //   _selectedAlarmType != -1 &&
    //   _selectedAlarmType === AlarmMessageType.groupChatMessage &&
    //   _selectecAlarmDataId &&
    //   gid &&
    //   _selectecAlarmDataId === gid
    // ) {
    //   isconsole && console.log(
    //     "【群组列表选中】当前item已处于selected状态，无需再次触发selected处理(当前_selectedAlarmType=" +
    //       _selectedAlarmType +
    //       " | _selectecAlarmDataId=" +
    //       _selectecAlarmDataId +
    //       ", 上将要选中的gid=" +
    //       gid +
    //       ")"
    //   );

    //   // ui上显示为选中样式
    //   //$("#alarms_li_"+_selectedAlarmType+"_"+_selectecAlarmDataId).addClass("active");
    // } else {

    // 本条设置选中前，如果之前已经有选中，则应首先取消此item的“选中”ui样式
    // 条件：即当_currentChattingUserId不为空且不为'N/A'时即表示是有效的选中
    // 说明：此处的'N/A'是由removeOnlineVisitor时设置，详见对应代码处的注释。
    if (
      _selectedAlarmType != -1 &&
      _selectecAlarmDataId &&
      _selectecAlarmDataId !== "N/A"
    ) {
      $("#group_li_gid_" + _selectecAlarmDataId).removeClass("active");

      // 保存聊天文本输入框中未发出的内容为草稿
      var draft = RBChatChattingContentPaneUI.getInputContent();
      if (!RBChatChattingContentPaneUI.isInputContentEmpty()) {
        // 保存
        MessagesDraftCache.putDraft(
          _selectedAlarmType,
          _selectecAlarmDataId,
          draft
        );
        // 清空输入框
        RBChatChattingContentPaneUI.clearInputContent();
        // 首页“消息”的对应item上，更新显示内容为“[草稿]。。。。”
        RBChatAlarmsUI.setDraftShow(
          _selectedAlarmType,
          _selectecAlarmDataId,
          draft
        );
      }
    }

    // 设置当前id为最新选中的DOM id
    _selectedAlarmType = AlarmMessageType.groupChatMessage; // 群组聊天，对应的首页“消息”类型默认就是这个
    _selectecAlarmDataId = gid;
    // isconsole && console.log(' 222_selectedAlarmType', _selectedAlarmType)
    // isconsole && console.log(' 222_selectecAlarmDataId', _selectecAlarmDataId)
    RBChatMainUI.setCurrentSelectedAlarm(
      _selectedAlarmType,
      _selectecAlarmDataId
    );

    // isconsole && console.log("【群组列表选中】您当前点击（选中）的好友是gid=" + gid);

    // ui上显示为选中样式
    // $("#group_li_gid_" + gid).addClass("active");

    // 恢复聊天文本输入框中未发出的草稿内容
    // if (
    //   MessagesDraftCache.containsDraft(
    //     _selectedAlarmType,
    //     _selectecAlarmDataId
    //   )
    // ) {
    //   // 恢复草稿到输入框
    //   RBChatChattingContentPaneUI.setInputContent(
    //     MessagesDraftCache.getDraft(_selectedAlarmType, _selectecAlarmDataId)
    //   );
    //   // 清除“草稿”缓存
    //   MessagesDraftCache.removeDraft(
    //     _selectedAlarmType,
    //     _selectecAlarmDataId
    //   );
    //   // 清除首页“消息”的对应item上的“[草稿]。。。。”的内容显示
    //   RBChatAlarmsUI.clearDraftShow(_selectedAlarmType, _selectecAlarmDataId);
    // }

    // 输入框获得焦点
    // RBChatChattingContentPaneUI.foucusToInputContent();

    // 同时取消首页“消息”item上的未读标识的显示（如果已显示未读标识的话）
    //setOnlineVisitorUnread(visitorId, false);
    // RBChatAlarmsUI.resetUnread(_selectedAlarmType, _selectecAlarmDataId);

    // 载入存放在本地JS缓存中的当前visitor的聊天记录

    // RBChatChattingContentPaneUI.loadChatHistoryFromLocalCache(
    //   _selectedAlarmType,
    //   gid
    // );

    // 尝试从服务端加载该用户的聊天历史记录
    RBChatChattingContentPaneUI.loadChattingHistoryFromServer(
      _selectedAlarmType,
      gid
    );

    // 加载右边的详情查看功能
    // RBChatRightDetailUI.showTabsForSelectedAlarm(
    //   AlarmMessageType.groupChatMessage,
    //   gid
    // );
    // }
    //
    //// just for debug!!!!!!!!!!!!!!!!!
    //SingleChattingCache.showAllCacheForDebug();
  };

  /**
   * 刷新群组item总数的UI显示，并同时决定内容UI的可见性（当Item数为0时显示空UI，否则显示正常的列表UI，提升体验）。
   */
  //启用旧聊天列表框
  // UIModule3_2.prototype.refreshGroupsItemCountShow = function() {
  //   var cntUIObj1 = $("#im-panel-userlist-wrap-groups-allcount");
  //   var cnt = GroupsProvider.size();

  //   if (cnt) {
  //     cntUIObj1.text(cnt);
  //     if (this.$notEmptyUIRoot.css("display") == "none") {
  //       this.$notEmptyUIRoot.show();
  //     }

  //     if (this.$emptyUIRoot.css("display") == "block") {
  //       this.$emptyUIRoot.hide();
  //     }
  //     //cntUIObj2.text(cnt);
  //   } else {
  //     cntUIObj1.text(0);
  //     this.$notEmptyUIRoot.hide();
  //     this.$emptyUIRoot.show();
  //     //cntUIObj2.text(0);
  //   }
  // };

  /**
   * 刷新列表中群组的选中ui选中样式显示（跟首页“消息”里的item选中内容保持一致！）.
   *
   * 本方法主要用于主界面，左边的主tab列表切换时，即时根据首页“消息”的选中情况，刷新本列表中对应群组的选中样式（不然ui选中样式就不同步了哦）。
   */
  UIModule3_2.prototype.refreshGroupItemSelectedUI = function () {
    var _selectedAlarmType = RBChatMainUI.getCurrentSelectedAlarmType();
    var _selectecAlarmDataId = RBChatMainUI.getCurrentSelectedAlarmDataId();

    // 将先将所有群组列表的item的ui选中样式清除（也就是#kchat-im-panel-userlist-groups元素的直接子li）
    var $allRosterItems = $("#kchat-im-panel-userlist-groups li");
    $allRosterItems.removeClass("active");

    // 刷新显示对应群组item的选中样式（目的是与首页“消息”里的item选中情况保持同步）
    if (
      _selectedAlarmType === AlarmMessageType.groupChatMessage &&
      _selectecAlarmDataId &&
      _selectecAlarmDataId !== "N/A"
    ) {
      $("#group_li_gid_" + _selectecAlarmDataId).addClass("active");
    }
  };

  // 新建本模块对象
  var thisModule = new UIModule3_2();
  // 调用初始化方法
  thisModule.init();

  return thisModule; // 此种方式用于构造器的方式
})();

/**
 * 首页“消息”列表UI模块（是一个windows范围内的全局对象）。
 *
 * ------------------------------------------------------------
 * 【首页通知数据的封装类 - AlarmMessageDto】
 * -[1] 首页"消息"item的类型
 *      int alarmMessageType = AlarmMessageType.undefine;
 * -[2] 首页"消息"item的数据id
 *      String dataId = null;
 * -[3] 首页"消息"item的标题文本
 *      String title = null;
 * -[4] 首页"消息"item的内容文本
 *      String msgContent = null;
 * -[5] 首页"消息"item的java日期时间戳（GMT默认时区），此字段值目前仅用于UI显示，不作它用
 *      long date = 0;
 * -[6] 首页"消息"item的未读数
 *      String flagNum = null;
 *
 * -[7] 首页"消息"item的中存储的额外对象：此参数不是必须的
 *      Object extraObj = null;
 *
 * -[8] 首页"消息"item是否需要置顶（默认false，true表示需要置顶）
 *      boolean alwaysTop = false;
 *
 * -[9] 首页"消息"item是否有头像（此项针对一对一聊天、群聊天，其中一对一聊天时用户可能未设置头像则此值应为false，群聊默认都有群头像，可无件设true）
 *      boolean hasAvatar = true;
 * ------------------------------------------------------------
 */
var RBChatAlarmsUI = (function () {
  // 构造器（相当于java里的构造方法）
  var UIModule4 = function (argument) {
    // 更多按钮
    this.$moreBtn = $("#im-panel-userlist-wrap-alarms-more");

    // 没有数据时显示的空数据提示ui根对象
    this.$emptyUIRoot = $("#kchat-im-panel-userlist-empty-alarms");
    // 有数据时正常显示数据的ui根对象
    this.$notEmptyUIRoot = $("#kchat-im-panel-userlist-alarms");
  };

  /**
   * 本封装对象的所有初始化动作，放在本函数中执行。
   */
  UIModule4.prototype.init = function () {
    this.initButtonsEvent();
  };

  /**
   * 为各种按钮增加点击事件处理。
   */
  UIModule4.prototype.initButtonsEvent = function () {
    //------------------------------- “+”按钮的事件处理 START
    // 弹出菜单层根div
    var $morePopup = $("#im-panel-userlist-wrap-alarms-add-popup");

    // 各菜单项对象
    // var menuItem1Obj = $("#im-panel-userlist-wrap-alarms-add-popup-addfriend");
    // var menuItem2Obj = $("#im-panel-userlist-wrap-alarms-add-popup-addgroup");

    // 点击设置按钮的事件处理
    this.$moreBtn.click(function (event) {
      $morePopup.toggle();
      event.stopPropagation(); //阻止冒泡（否则事件传递到body后，立即又被hide了）
    });

    // 各菜单项的点击事件
    // menuItem1Obj.click(function() {
    //   RBChatDialogHelper.showQueryUserForm();
    //   $morePopup.hide();
    // });
    // menuItem2Obj.click(function() {
    //   //alert('本功能稍后实现！');
    //   //RBChatDialogHelper.showAlertDialog_INFO('友情提示', '本功能稍后实现！');

    //   //var dialog = RBChatGroupMemberDialogFactory(
    //   //    GroupMemberDialogUsed.USED_FOR_CREATE_GROUP, null, true);
    //   //dialog.loadAndShow();

    //   RBChatDialogHelper.showCreateGroupDialog();

    //   $morePopup.hide();
    // });

    // 点击空白处的事件处理（希望点空白，能自动隐藏菜单层的显示）
    $("body").click(function (event) {
      $morePopup.hide();
    });
    //------------------------------- “+”按钮的事件处理 END
  };

  /**
   * 重新加载历史数据、离线数据并在ui上显示（可用于界面刷新按钮功能时）。
   *
   * @param fn_callback_complete 通知此回调，整个reload成功完成。此回调
   * 非必须参数，可用于调用者在本函数中的ajax异步调用完成后再进行其它的事情处理
   */
  UIModule4.prototype.reload = function (fn_callback_complete) {
    var that = this;

    //*** 【重要说明】：以下异步ajax调用，为了保证数据加载顺序，后一个ajax调用是在
    //***             前一个ajax调用成功后执行的，代码看起来不够优雅，但js里只能这样了。

    // 【【1】AJAX异步接口调用】从服务端异步加载聊天历史（就是显示在首页“消息”里的item）
    AlarmsProvider.refreshHistoryChattingAlarmsAsync(function (
      alarmsHistoryArrays
    ) {
      // 将加载完成后的聊天历史在UI上显示出来
      that.refreshHistoryChattingAlarmsUI(alarmsHistoryArrays);

      // 【【2】AJAX异步接口调用】从服务端异步加载“离线聊天消息”
      // 补充：回调参数的数据意义，请详见http rest【接口1008-4-8】的文档说明，或者服务端源码
      SingleChattingCache.loadOfflineMessagesAsync(null, function (
        offlineMessagesList
      ) {
        // 在界面上显示出来
        that.refreshOfflineMessagesToUI(offlineMessagesList);

        // 【【3】AJAX异步接口调用】从服务端异步加载“未处理的加好友请求”（并显示在首页“消息”里）
        // 补充：回调参数的数据意义，请详见http rest【接口1008-4-9】的文档说明，或者服务端源码
        AlarmsProvider.refreshOfflineAddFriendReqAlarmAsync(function (
          req_count,
          latest_req_obj
        ) {
          // 未处理数大于0时
          if (req_count && req_count > 0) {
            // 请求时间戳
            var reqTimestamp = null;
            // 请求者昵称
            var reqNickname = latest_req_obj.nickname;

            // 如果最近一个加好友请求的数据封装对象不为空，就从中取出需要的据（具体对象字段
            // ，请详见http rest【接口1008-4-9】的文档说明，或者服务端源码）
            if (latest_req_obj) {
              reqTimestamp = latest_req_obj.ex10;
            }

            // 在界面上显示出来
            that.refreshAddFriendReqAlarmUI(
              reqNickname,
              reqTimestamp,
              req_count
            );

            // 通知回调，整个reload成功完成
            if (fn_callback_complete) {
              fn_callback_complete();
            }
          }
        });
      });
    });
  };

  /**
   * 刷新聊天记录item在首页“消息”列表中的ui显示。
   *
   * @param arrayArrays 使用历史聊天记录2维数组数据，来刷新列表UI
   */
  //UIModule4.prototype.refreshListUI = function (arrayArrays) {
  UIModule4.prototype.refreshHistoryChattingAlarmsUI = function (arrayArrays) {
    // 先清空显示
    this.clear();

    // 再用新的数据构建列表ui
    if (arrayArrays && arrayArrays.length > 0) {
      this.$notEmptyUIRoot.show();
      this.$emptyUIRoot.hide();

      // 标准的for循环：遍历 Array[Array对象] 2维数组，
      // 数组内各单元的数据意义，详见http rest 接口“【接口1008-26-7】”的文档说明（或对照服务端代码）
      for (var i = 0; i < arrayArrays.length; i++) {
        var row = arrayArrays[i];

        var chatUserUid = row[0];
        var chatUserNickname = row[1];
        var msgType = row[2]; // 聊天消息类型，见MsgBodyRoot类中的定义，详见：http://docs.52im.net/extend/docs/api/rainbowchatserver4_pro/constant-values.html#com.x52im.rainbowchat.im.dto.MsgBodyRoot.CHAT_TYPE_GROUP$CHAT
        var msgContent = row[3];
        var msgTimestamp = row[5]; // 消息时间（java时间戳）

        var isFriend = row[7]; // 此聊天对象是否是“我”的好友，本字段值为：0或1

        var chatType = row[8]; // 2表示群聊，否则是单聊（See ChatModeType）
        var gid = row[9]; // 群id（群聊消息时有意义）
        var gname = row[10]; // 群名称（群聊消息时有意义）

        var alarmData = null;

        // 群聊消息
        if (chatType == ChatModeType.CHAT_TYPE_GROUP$CHAT) {
          // 群聊消息的发出者uid
          var srcUid = row[6];
          // true表示是我自已发出的群聊消息
          var isMe = srcUid == LocalUserInfo.getUid;

          // 我自已发出的消息，在首页“消息”里显示时，不需要显示昵称了（就像微信一样）
          alarmData = AlarmsProvider.createAGroupChatMsgAlarm(
            msgType,
            msgContent,
            gname,
            gid,
            isMe ? null : chatUserNickname,
            RBChatUtils.isStringEmpty(msgTimestamp)
              ? RBChatUtils.getCurrentUTCTimestamp()
              : msgTimestamp
          );
        }
        // 单聊消息
        else {
          // 是“我”的好友
          if (isFriend == 1) {
            alarmData = AlarmsProvider.createChatMessageAlarm(
              msgType,
              msgContent,
              chatUserNickname,
              chatUserUid,
              RBChatUtils.isStringEmpty(msgTimestamp)
                ? RBChatUtils.getCurrentUTCTimestamp()
                : msgTimestamp
            );
          } else {
            alarmData = AlarmsProvider.createATempChatMsgAlarm(
              msgType,
              msgContent,
              chatUserNickname,
              chatUserUid,
              RBChatUtils.isStringEmpty(msgTimestamp)
                ? RBChatUtils.getCurrentUTCTimestamp()
                : msgTimestamp
            );
          }
        }

        // 将数据插入到UI界面中显示之
        this.insertItem(alarmData, false);
      }
    } else {
      this.$notEmptyUIRoot.hide();
      this.$emptyUIRoot.show();
    }
  };

  /**
   * 刷新“未处理好友请求”的item在首页“消息”列表中的ui显示。
   *
   * @param latestReqNickname 最新一次好友请求者的昵称
   * @param latestReqTimestamp 最新一次好友请求时间戳
   * @param unprocessedCount 未处理的好友请求总数量
   */
  UIModule4.prototype.refreshAddFriendReqAlarmUI = function (
    latestReqNickname,
    latestReqTimestamp,
    unprocessedCount
  ) {
    // 在首页“消息”列表中显示一个item，方便点击查看所有好友请求列表
    var alarmMessageDTO = AlarmsProvider.createAddFriendReqMergeAlarm(
      latestReqNickname,
      latestReqTimestamp
    ); //, srcUserInfo.user_uid);
    //processRecivedMessage(false, false, alarmMessageDTO, null);
    // 插入或更新首页“消息”item的本地缓存数据模型
    this.insertOrUpdate(alarmMessageDTO, true);
    // ui上显示未读标识
    //this.addUnread(alarmMessageDTO.alarmMessageType
    //    , LocalUserInfo.getUid()//alarmMessageDTO.dataId
    //    , unprocessedCount);
    this.addUnread_for_addFriendReq(unprocessedCount);
  };

  /**
   * 拉取离线消息并显示到UI界面上。
   *
   * @param offlineMessagesList 1维Vector<OfflineMsgDTO>对象数组，对象OfflineMsgDTO的文档
   * ，详见：http://docs.52im.net/extend/docs/api/rainbowchatserver4_pro/com/x52im/rainbowchat/http/logic/dto/OfflineMsgDTO.html
   */
  UIModule4.prototype.refreshOfflineMessagesToUI = function (
    offlineMessagesList
  ) {
    if (offlineMessagesList && offlineMessagesList.length > 0) {
      RBChatUtils.logToConsole(
        "【refreshOfflineMessagesToUI】离线消息读取成功，共有消息条数：" +
        offlineMessagesList.length
      );

      // 标准的for循环：遍历 Array[OfflineMsgDTO] 1维数组，
      // 数组内各单元的数据意义，详见http rest 接口“【接口1008-4-8】”的文档说明（或对照服务端代码）
      for (var i = 0; i < offlineMessagesList.length; i++) {
        // 取出一条离线消息原始数据对象(详见：http://docs.52im.net/extend/docs/api/rainbowchatserver4_pro/com/x52im/rainbowchat/http/logic/dto/OfflineMsgDTO.html)
        var offlineMessage = offlineMessagesList[i];

        RBChatUtils.logToConsole(
          "【refreshOfflineMessagesToUI】正在处理离线消息数据DTO->" +
          JSON.stringify(offlineMessage)
        );

        // 聊天模式
        var chatType = offlineMessage.chat_type;

        var msgType = offlineMessage.msg_type;
        var fromUid = offlineMessage.user_uid;
        var fromNickname = offlineMessage.nickName;
        var msgContent = offlineMessage.msg_content;
        var msgTimestamp = offlineMessage.history_time2;

        // 普通群组离线聊天消息
        if (chatType == ChatModeType.CHAT_TYPE_GROUP$CHAT) {
          var toGid = offlineMessage.group_id;
          var toGname = offlineMessage.group_name;

          var alarmMessageDTO = AlarmsProvider.createAGroupChatMsgAlarm(
            msgType,
            msgContent,
            toGname,
            toGid,
            fromNickname,
            msgTimestamp
          );
          var chatMsgEntity = ChatMsgEntity.prepareRecievedMessage(
            fromUid,
            fromNickname,
            msgContent,
            msgTimestamp,
            msgType
          );

          // 处理该离线消息在ui上的显示逻辑
          RBChatMainUI.processRecivedMessage(
            false,
            true,
            alarmMessageDTO,
            chatMsgEntity
          );
        }
        // 普通一对一离线聊天消息（好友聊天或陌生人聊天）
        else {
          // 【正式聊天消息】该离线消息的发送者在好友列表中（是我的好友消息）
          if (RosterProvider.isUserInRoster(fromUid)) {
            var alarmMessageDTO = AlarmsProvider.createChatMessageAlarm(
              msgType,
              msgContent,
              fromNickname,
              fromUid,
              msgTimestamp
            );
            var chatMsgEntity = ChatMsgEntity.prepareRecievedMessage(
              fromUid,
              fromNickname,
              msgContent,
              msgTimestamp,
              msgType
            );

            // 处理该离线消息在ui上的显示逻辑
            RBChatMainUI.processRecivedMessage(
              false,
              false,
              alarmMessageDTO,
              chatMsgEntity
            );
          }
          // 【临时聊天消息】只在该人不在好友列表中，即判定该消息是临时聊天消息（即陌生人消息）
          else {
            var alarmMessageDTO = AlarmsProvider.createATempChatMsgAlarm(
              msgType,
              msgContent,
              fromNickname,
              fromUid,
              msgTimestamp
            );
            var chatMsgEntity = ChatMsgEntity.prepareRecievedMessage(
              fromUid,
              fromNickname,
              msgContent,
              msgTimestamp,
              msgType
            );

            // 处理该离线消息在ui上的显示逻辑
            RBChatMainUI.processRecivedMessage(
              false,
              false,
              alarmMessageDTO,
              chatMsgEntity
            );
          }
        }
      }
    }
  };

  /**
   * 清空列表的UI。
   */
  UIModule4.prototype.clear = function () {
    // 清空列表ui显示内容
    this.$notEmptyUIRoot.empty();

    //** 刷新当前的消息数UI显示
    this.refreshAlarmsItemCountShow();
  };

  /**
   * 指定首页“消息”类型的item是否已经存在于ui中。
   *
   * @param alarmMessageType
   * @param dataId
   * @returns {boolean} true表示已存在，否则不存在
   */
  UIModule4.prototype.existsItem = function (alarmMessageType, dataId) {
    var $itemObj = $("#alarms_li_" + alarmMessageType + "_" + dataId);

    // 因为jquery取元素函数返回的结果是以数组形式返回的
    if ($itemObj.length > 0) return true;

    return false;
  };

  /**
   * 删除首页“消息”里指定类型item的UI（包括相关的连动UI逻辑处理）。
   *
   * @param alarmMessageType
   * @param dataId
   * @returns {boolean} true表示已删除，否则不是
   */
  UIModule4.prototype.deleteItem = function (alarmMessageType, dataId) {
    if (this.existsItem(alarmMessageType, dataId)) {
      // 将item从从ui上移除
      $("#alarms_li_" + alarmMessageType + "_" + dataId).remove();

      // 如果删除的是当前正在聊天中的首页“消息”item，则还需要额外做些事
      if (
        RBChatMainUI.isCurrentSelectedAlarm(
          AlarmMessageType.reviceMessage,
          dataId
        ) ||
        RBChatMainUI.isCurrentSelectedAlarm(
          AlarmMessageType.tempChatMessage,
          dataId
        ) ||
        RBChatMainUI.isCurrentSelectedAlarm(
          AlarmMessageType.groupChatMessage,
          dataId
        )
      ) {
        // 清空聊天内容区UI
        RBChatChattingContentPaneUI.clearChatPane();

        // 清空右边详情功能区的tabs
        RBChatRightDetailUI.clearTabs();
        // 清空右边详细功能区的中间内容UI
        RBChatRightDetailUI.clearDetailContent();
        // 清空右边详细功能区的底部UI
        RBChatRightDetailUI.clearBottom();

        // 重置当前已被选中的首页“消息”的item标识
        RBChatMainUI.setCurrentSelectedAlarm(-1, null);

        // 请除此聊天对象的历史记录加载标识
        RBChatChattingContentPaneUI.removeSingleChatHistoryCurrentPages(dataId);
      }

      //** 刷新当前的消息数UI显示
      this.refreshAlarmsItemCountShow();

      return true;
    }

    return false;
  };

  /**
   * 插入或更新一个item。
   *
   * @param amd
   * @param toFirst true表示：插入到所有元素的前面（作为第1个）、或更新完成后移到首位，false：表示插入到尾部或者更新完成后不进行位置移动
   * @return boolean true表示本次插入之前此item不存在，否则本次是update而不是全新insert
   */
  UIModule4.prototype.insertOrUpdate = function (amd, toFirst) {
    if (this.existsItem(amd.alarmMessageType, amd.dataId)) {
      RBChatUtils.logToConsole(
        "【首页“消息”-insertOrUpdate】alarmMessageType=" +
        amd.alarmMessageType +
        ", dataId=" +
        amd.dataId +
        "的item已存在【YES】。"
      );

      // 已存在则更新之
      this.updateItemContent(
        amd.alarmMessageType,
        amd.dataId,
        amd.date,
        amd.msgContent,
        amd.title
      );

      if (toFirst) this.moveToFirst(amd.alarmMessageType, amd.dataId);

      return false;
    } else {
      RBChatUtils.logToConsole(
        "【首页“消息”-insertOrUpdate】alarmMessageType=" +
        amd.alarmMessageType +
        ", dataId=" +
        amd.dataId +
        "的item不存在【NO】！"
      );

      // 不存在则新插入之
      this.insertItem(amd, toFirst);

      return true;
    }
  };

  /**
   * 将指定的item移动到首位。
   *
   * @param alarmMessageType
   * @param dataId
   */
  UIModule4.prototype.moveToFirst = function (alarmMessageType, dataId) {
    var $itemObj = $("#alarms_li_" + alarmMessageType + "_" + dataId);

    // 因为jquery取元素函数返回的结果是以数组形式返回的
    if ($itemObj.length > 0) {
      // 将此元素移到父对象中的第1个
      $itemObj.prependTo(this.$notEmptyUIRoot);
    }
  };

  /**
   * 添加一个"消息"item到ui上。
   *
   * @param amd AlarmMessageDto对象（对象属性约定详见 RBChatAlarmsUI 注释部分）
   * @param toFirst true表示加到所有元素的前面（作为第1个），否则作为最后一个加入到父对象上
   */
  UIModule4.prototype.insertItem = function (amd, toFirst) {
    // "消息"类型
    var alarmMessageType = amd.alarmMessageType;
    var dataId = amd.dataId;
    // 标题文本
    var title = amd.title; //RBChatUtils.beautySubstring(amd.title, 6, true);
    // 内容文本
    var alarmContent = amd.msgContent;
    // 日期时间的时间戳形式（单位：毫秒）
    var dateTimestamp = amd.date;
    //// 未读消息数
    //var flagNum = amd.flagNum;

    // 时期时间的友好字符串形式
    var dateHuman = dateTimestamp
      ? RBChatUtils.getTimeStringAutoShort(dateTimestamp, false)
      : "";
    // 内容是否为空
    var hasContent = !RBChatUtils.isStringEmpty(alarmContent);
    // item里的文本内容
    var contentToShow = hasContent ? alarmContent : "点击进入 ...";

    var that = this;

    // 默认的头像或图标url地址（当用户没有设置头像等情况下，就显示这个默认的）
    var iconUrl_default = null;
    // 真正的头像url地址（如果用户设置了头像、群有群图标等，就会在默认图标上显示这个）
    var iconUrl = null;

    // 是否可以被删除
    var canDelete = false;

    //** 按照提示类型的不同进行各自的数据设置逻辑
    if (
      alarmMessageType == AlarmMessageType.addFriendBeReject ||
      alarmMessageType == AlarmMessageType.reviceMessage
    ) {
      // 加好友请求被拒的消息显示时的默认头像
      if (alarmMessageType == AlarmMessageType.addFriendBeReject)
        iconUrl_default =
          "../images/main_alarms_sns_addfriendreject2r_message_icon.png";
      // 收到的聊天消息时的默认头像
      else if (alarmMessageType == AlarmMessageType.reviceMessage) {
        iconUrl_default = "../images/main_alarms_chat_message_icon.png";

        //## 额外的代码逻辑：
        // 既然现在是正式好友了，尝试删除之前临时聊天时在首页留下的消息，否则看起来不好看撒（又是临时聊天的又是正式聊天的）
        this.deleteItem(AlarmMessageType.tempChatMessage, dataId);

        // 可被删除
        canDelete = true;
      }

      // 尝试拼接真正的头像加载url（即使该用户未设置头像，此url也会返回1像素透明图片，也就不会挡住默认头像的显示了）
      iconUrl = RBChatUtils.getUserAvatarDownloadURL(dataId, true);
    }
    // 陌生人/临时聊天
    else if (alarmMessageType == AlarmMessageType.tempChatMessage) {
      // 先设定一个默认图标
      iconUrl_default = "../images/main_alarms_tenpchat_message_icon.png";
      // 尝试拼接真正的头像加载url（即使该用户未设置头像，此url也会返回1像素透明图片，也就不会挡住默认头像的显示了）
      iconUrl = RBChatUtils.getUserAvatarDownloadURL(dataId, true);

      //## 额外的代码逻辑：
      // 既然现在要显示的陌生人首页"消息"，则首先尝试删除之前正式聊天时在首页留
      // 下的消息item，否则用户会认为是bug（又是临时聊天的又是正式聊天的）
      this.deleteItem(AlarmMessageType.reviceMessage, dataId);

      // 可被删除
      canDelete = true;
    }
    // 群组聊天
    else if (alarmMessageType == AlarmMessageType.groupChatMessage) {
      iconUrl_default = "../images/groupchat_groups_icon_default.png";
      // 尝试拼接真正的群头像加载url
      iconUrl = RBChatUtils.getGroupAvatarDownloadURL(dataId, true);

      // 可被删除
      canDelete = true;
    }
    // 加好友请求
    else if (alarmMessageType == AlarmMessageType.addFriendRequest)
      iconUrl_default =
        "../images/main_alarms_sns_addfriendrequest_message_icon.png";
    else if (alarmMessageType == AlarmMessageType.systemDevTeam)
      iconUrl_default = "../images/main_alarms_sns_undefine_icon.png";
    else if (alarmMessageType == AlarmMessageType.systemQNA)
      iconUrl_default = "../images/main_alarms_sns_undefine_icon.png";
    else {
      iconUrl_default = "../images/main_alarms_system_message_icon.png";
    }

    var titleFlag = "";
    if (alarmMessageType == AlarmMessageType.tempChatMessage) {
      titleFlag = "<span class='msg_title_flag' title='陌生人' >陌</span>";
    } else if (alarmMessageType == AlarmMessageType.groupChatMessage) {
      titleFlag = "<span class='msg_title_flag_group' title='群聊'>群</span>";
    }
    //** 准备好item的html
    var html =
      "<li id='alarms_li_" +
      alarmMessageType +
      "_" +
      dataId +
      "' im-alarmtype='" +
      alarmMessageType +
      "' im-dataid='" +
      dataId +
      "'>" +
      "       <div>" +
      "            <a class='top-tag' title='Current Tag'></a>" +
      (canDelete
        ? " <a class='close' title='删除消息' id='alarms_li_del_" +
        alarmMessageType +
        "_" +
        dataId +
        "'></a>"
        : "") +
      "            <div class='avatar-source human'>" +
      "                 <img src='" +
      iconUrl_default +
      "'>" +
      (iconUrl
        ? "        <img id='alarms_li_icon_" +
        alarmMessageType +
        "_" +
        dataId +
        "' src='" +
        iconUrl +
        "'>"
        : "") +
      "                 <span id='alarms_li_unreadflag_" +
      alarmMessageType +
      "_" +
      dataId +
      "' class='im-left-unreadmsg-flagnum' style='display:none;'>0</span>" +
      "            </div>" +
      "            <div class='info'>" +
      "              <h4>" +
      titleFlag +
      "<span id='alarms_li_msgtitle_" +
      alarmMessageType +
      "_" +
      dataId +
      "' class='msg_title " +
      (RBChatUtils.isStringEmpty(titleFlag) ? "" : "msg_title_has_flag") +
      "'>" +
      title +
      "</span><span id='alarms_li_msgtime_" +
      alarmMessageType +
      "_" +
      dataId +
      "' class='msg_time'>" +
      dateHuman +
      "</span></h4>" +
      "              <p>" +
      "                  <span id='alarms_li_msgcontent_" +
      alarmMessageType +
      "_" +
      dataId +
      "' title='" +
      contentToShow +
      "'>" +
      RBChatUtils.replacePlaceholderForAlarmsItemContent(
        RBChatChattingContentPaneUI.replaceEmojiPlaceholderToHTML(contentToShow)
      ) + //+contentToShow
      "</span>" +
      "              </p>" +
      "            </div>" +
      "        </div>" +
      "   </li>";

    //** 添加到"消息"列表
    if (toFirst) this.$notEmptyUIRoot.prepend(html);
    else this.$notEmptyUIRoot.append(html);

    if (canDelete) {
      //** 为该“消息”的“删除”图标添加点击事件
      $("#alarms_li_del_" + alarmMessageType + "_" + dataId).click(function (
        event
      ) {
        // 执行“删除”操作
        that.deleteWithConfirm(alarmMessageType, dataId);
        //阻止点击事件继续冒泡（防止点击删除图标的同时，又触发selectItem事件的处理，感觉不够爽）
        event.stopPropagation();
      });
    }

    //** 为“消息”列表的item添加点击事件处理
    $("#alarms_li_" + alarmMessageType + "_" + dataId).click(function () {
      //// 取出vid值
      ////var vid = $("#online_li_vid_"+visitorId).attr('im-date');

      // 如果点击的是：一对一好友聊天、陌生人/临时聊天、群组聊天
      if (
        alarmMessageType == AlarmMessageType.reviceMessage ||
        alarmMessageType == AlarmMessageType.tempChatMessage ||
        alarmMessageType == AlarmMessageType.groupChatMessage
      ) {
        // 设置选中
        that.selectedItem(alarmMessageType, dataId);
        RBChatChattingContentPaneUI.showRightChatContent();
        RBChatChattingContentPaneUI.scrollToBottom4IM();
      }
      // 如果点击的是：加好友请求
      else if (alarmMessageType == AlarmMessageType.addFriendRequest) {
        // 显示加好友请求列表界面
        RBChatDialogHelper.showOfflineAddFriendsReq();
      }
      // 如果点击的是：加好友请求被拒绝的通知
      else if (alarmMessageType == AlarmMessageType.addFriendBeReject) {
        // 点击此类消息时，就弹出该用户的个人信息显示吧
        RBChatDialogHelper.showUserInfoFromServer(false, null, dataId, null);
        // 清空未读数
        that.resetUnread(alarmMessageType, dataId);
      } else {
        //alert('未定义的消息类型！');
        RBChatDialogHelper.showAlertDialog_INFO(
          "友情提示",
          "未定义的消息类型！"
        );
      }
    });

    //** 刷新当前的消息数UI显示
    this.refreshAlarmsItemCountShow();

    RBChatUtils.logToConsole(
      '【"消息"列表UI处理】alarmMessageType=' +
      alarmMessageType +
      ", dataId=" +
      dataId +
      "已插入到列表UI中。【OK】"
    );
  };

  /**
   * 更新首页“消息”列表中用户Item上显示的最近消息时间和消息内容。
   *
   * @param time
   * @param msgContent
   */
  UIModule4.prototype.updateItemContent = function (
    alarmMessageType,
    dataId,
    time,
    msgContent,
    title
  ) {
    var msgTimeObj = $("#alarms_li_msgtime_" + alarmMessageType + "_" + dataId);
    var magContentObj = $(
      "#alarms_li_msgcontent_" + alarmMessageType + "_" + dataId
    );
    var msgTitleObj = $(
      "#alarms_li_msgtitle_" + alarmMessageType + "_" + dataId
    );

    msgTimeObj.text(
      time ? RBChatUtils.getTimeStringAutoShort(time, false) : ""
    );

    if (msgContent) {
      // 先对表情占位符、特殖消息标签占位符进行替换
      var msgContentAfter = RBChatUtils.replacePlaceholderForAlarmsItemContent(
        RBChatChattingContentPaneUI.replaceEmojiPlaceholderToHTML(msgContent)
      );

      //magContentObj.html(msgContent);
      magContentObj.html(msgContentAfter); // 不用.text()的得因是 .text()会把内容中的html进行转义，而.html()则不会
      magContentObj.attr("title", msgContent);
    } else {
      magContentObj.text("No more messages");
      magContentObj.attr("title", "No more messages");
    }

    if (title) {
      msgTitleObj.text(title); //RBChatUtils.beautySubstring(title, 10, false));
    }
  };

  /**
   * 对指定的item显示“草稿”。
   *
   * @param alarmMessageType
   * @param dataId
   * @param draft 草稿内容
   * @since 2.0
   */
  UIModule4.prototype.setDraftShow = function (alarmMessageType, dataId, draft) {
    var magContentObj = $(
      "#alarms_li_msgcontent_" + alarmMessageType + "_" + dataId
    );
    if (draft) {
      // 草稿内容的显示“头部”
      var draftWithHead = '<span class="msg-flag-red">[草稿] </span>' + draft;

      // 先对表情占位符、特殖消息标签占位符进行替换
      //var msgContentAfter = RBChatUtils.replacePlaceholderForAlarmsItemContent(
      //    RBChatChattingContentPaneUI.replaceEmojiPlaceholderToHTML(draftWithHead));
      var msgContentAfter = RBChatChattingContentPaneUI.replaceEmojiPlaceholderToHTML(
        draftWithHead
      );

      // 不用.text()的得因是 .text()会把内容中的html进行转义，而.html()则不会
      magContentObj.html(msgContentAfter);
    } else {
      this.clearDraftShow(alarmMessageType, dataId);
    }
  };

  /**
   * 取消对指定的item显示“草稿”。
   *
   * @param alarmMessageType
   * @param dataId
   * @since 2.0
   */
  UIModule4.prototype.clearDraftShow = function (alarmMessageType, dataId) {
    var magContentObj = $(
      "#alarms_li_msgcontent_" + alarmMessageType + "_" + dataId
    );

    // title里是正常的显示内容
    var title = magContentObj.attr("title");

    // 先对表情占位符、特殖消息标签占位符进行替换
    var msgContentAfter = RBChatUtils.replacePlaceholderForAlarmsItemContent(
      RBChatChattingContentPaneUI.replaceEmojiPlaceholderToHTML(title)
    );

    // 将title内容显示到content里就是回复原先的显示了
    magContentObj.html(msgContentAfter);
  };

  /**
   * 单独的群聊item的名称更新。
   *
   * @param newGroupName 新的群聊名称
   * @since 1.3
   */
  UIModule4.prototype.updateGroupName = function (gid, newGroupName) {
    var msgTitleObj = $(
      "#alarms_li_msgtitle_" + AlarmMessageType.groupChatMessage + "_" + gid
    );
    if (msgTitleObj && newGroupName) {
      msgTitleObj.text(newGroupName);
    }
  };

  /**
   * 刷新群组头像的显示（此种情况主要用于：群成员变动时，群头像可能已经在服务端重新生成，刷新的目的是为了及时同步显示之）。
   *
   * @param gid
   */
  UIModule4.prototype.updateGroupAvatarShow = function (gid) {
    var $avatar = $(
      "#alarms_li_icon_" + AlarmMessageType.groupChatMessage + "_" + gid
    );
    if ($avatar) {
      $avatar.attr("src", RBChatUtils.getGroupAvatarDownloadURL(gid, true));
    }
  };

  /**
   * 带有确认对话框的删除“消息”实现函数（包括从UI上删除，并提交服务端进行数据库的数据删除）。
   *
   * @param uid
   * @param nickname
   */
  UIModule4.prototype.deleteWithConfirm = function (alarmMessageType, dataId) {
    var that = this;

    // 对话框id，为了防止全局取id对象发生冲突，建议必须使用
    var dialogId = RBChatDialogHelper.nextDialogId();
    // 点击确认按钮要执行的回调函数
    var fn_submitCallback = function () {
      RBChatDialogHelper.closeDialog(dialogId);
      that.delete(alarmMessageType, dataId);
    };

    // 显示确认对话框
    RBChatDialogHelper.showConfrimDialog(
      "确认提示",
      "确认删除",
      "此操作将删除与此相关的所有聊天记录，确定要删除吗？",
      dialogId,
      fn_submitCallback
    );
  };

  /**
   * 删除指定的“消息”（包括从UI上删除，并提交服务端进行数据库的数据删除）。
   *
   * @param alarmMessageType
   * @param dataId
   */
  UIModule4.prototype.delete = function (alarmMessageType, dataId) {
    var that = this;

    if (
      alarmMessageType == AlarmMessageType.tempChatMessage ||
      alarmMessageType == AlarmMessageType.reviceMessage ||
      alarmMessageType == AlarmMessageType.groupChatMessage
    ) {
      var localUserUid = LocalUserInfo.getObj().user_uid;

      var isDeleteGroupChatting =
        alarmMessageType == AlarmMessageType.groupChatMessage;

      // 调用HTTP REST接口：“【接口1008-5-8】删除聊天消息记录”，具体参数和返回值，详见接口文档或服务端代码。
      RBChatRestHelper.submitDeleteChattingMsgToServer(
        isDeleteGroupChatting,
        dataId,
        localUserUid,
        dataId,

        // 服务端好友关系数据删除成功
        function (returnValue) {
          if (returnValue) {
            // 服务端执行删除成功
            if ("1" == returnValue) {
              // 如果是单聊（好友聊、陌生人聊）
              if (
                alarmMessageType == AlarmMessageType.tempChatMessage ||
                alarmMessageType == AlarmMessageType.reviceMessage
              ) {
                // 从JS缓存中移除与指定好友的所有聊天数据
                SingleChattingCache.removeChatCache(dataId);
              }
              // 如果是群聊
              else if (alarmMessageType == AlarmMessageType.groupChatMessage) {
                // 从缓存中删除此群聊天记录
                GroupChattingCache.removeChatCache(dataId);
              }

              // 并尝试删除首页“消息”列表UI中的item
              that.deleteItem(alarmMessageType, dataId);

              // 删除成功的信息提示
              RBChatToastHelper.showToast_OK("删除成功", null);
            }
          } else {
            RBChatUtils.logToConsole_WARN(
              "[submitDeleteChattingMsgToServer] 删除“消息”请求完成，但服务端返回值是空！(" +
              returnValue +
              ")"
            );
          }
        },
        // 失败后的回调
        function (errorThrownStr) {
          RBChatDialogHelper.showAlertDialog_WARN(
            "删除失败",
            "删除“消息”失败了，可能是网络故障，请稍后再试！"
          );
        }
      );
    } else {
      RBChatDialogHelper.showAlertDialog_INFO(
        "目前不支持此类“消息”的删除（alarmMessageType=" +
        alarmMessageType +
        "，dataId=" +
        dataId +
        "）"
      );
    }
  };

  /**
   * 设置一个item为选中状态（并处理相应的数据加载、UI显示等完整逻辑）.
   *
   * @param alarmMessageType
   * @param dataId
   */
  UIModule4.prototype.selectedItem = function (alarmMessageType, dataId) {
    // ** 【补充说明】：
    // 1）当点击的是好友或陌生人聊天消息item时，跟 rbchat_ui_module.js中的RBChatRosterUI对象的.selectFriend(..)函数的代码逻辑是一致的！

    var _selectedAlarmType = RBChatMainUI.getCurrentSelectedAlarmType();
    var _selectecAlarmDataId = RBChatMainUI.getCurrentSelectedAlarmDataId();

    // 如果当前item已经被选中过了，就不需要再次触发selected了
    //d.getElementById("IM-chat-visitorName").innerHTML = constructVisitorName(visitorId);
    if (
      _selectedAlarmType != -1 &&
      alarmMessageType != -1 &&
      _selectedAlarmType === alarmMessageType &&
      _selectecAlarmDataId &&
      dataId &&
      _selectecAlarmDataId === dataId
    ) {
      // isconsole && console.log(
      //   '【首页"消息"处理】当前item已处于selected状态，无需再次触发selected处理(当前已选中_selectedContentType=' +
      //   _selectedAlarmType +
      //   " | _selectecContentId=" +
      //   _selectecAlarmDataId +
      //   ", 马上将要选中alarmMessageType=" +
      //   alarmMessageType +
      //   "|dataId=" +
      //   dataId +
      //   ")"
      // );

      // ui上显示为选中样式
      //$("#alarms_li_"+_selectedAlarmType+"_"+_selectecAlarmDataId).addClass("active");
    } else {
      // 本条设置选中前，如果之前已经有选中，则应首先取消此item的“选中”ui样式
      // 条件：即当_currentChattingUserId不为空且不为'N/A'时即表示是有效的选中
      // 说明：此处的'N/A'是由removeOnlineVisitor时设置，详见对应代码处的注释。
      if (
        _selectedAlarmType != -1 &&
        _selectecAlarmDataId &&
        _selectecAlarmDataId !== "N/A"
      ) {
        $(
          "#alarms_li_" + _selectedAlarmType + "_" + _selectecAlarmDataId
        ).removeClass("active");

        // 保存聊天文本输入框中未发出的内容为草稿
        var draft = RBChatChattingContentPaneUI.getInputContent();
        if (!RBChatChattingContentPaneUI.isInputContentEmpty()) {
          // 保存
          MessagesDraftCache.putDraft(
            _selectedAlarmType,
            _selectecAlarmDataId,
            draft
          );
          // 清空输入框
          RBChatChattingContentPaneUI.clearInputContent();
          // 首页“消息”的对应item上，更新显示内容为“[草稿]。。。。”
          RBChatAlarmsUI.setDraftShow(
            _selectedAlarmType,
            _selectecAlarmDataId,
            draft
          );
        }
      }

      // 设置当前id为最新选中的DOM id
      _selectedAlarmType = alarmMessageType;
      _selectecAlarmDataId = dataId;
      RBChatMainUI.setCurrentSelectedAlarm(alarmMessageType, dataId);

      //window.alert('您点击的是vid='+_selectecOnlineVisitorId);//visitorId);
      // isconsole && console.log(
      //   '【首页"消息"处理】您当前点击（选中）的是type=' +
      //   _selectedAlarmType +
      //   ",id=" +
      //   _selectecAlarmDataId
      // );

      // ui上显示为选中样式
      $(
        "#alarms_li_" + _selectedAlarmType + "_" + _selectecAlarmDataId
      ).addClass("active");

      // 恢复聊天文本输入框中未发出的草稿内容
      if (
        MessagesDraftCache.containsDraft(
          _selectedAlarmType,
          _selectecAlarmDataId
        )
      ) {
        // 恢复草稿到输入框
        RBChatChattingContentPaneUI.setInputContent(
          MessagesDraftCache.getDraft(_selectedAlarmType, _selectecAlarmDataId)
        );
        // 清除“草稿”缓存
        MessagesDraftCache.removeDraft(
          _selectedAlarmType,
          _selectecAlarmDataId
        );
        // 清除首页“消息”的对应item上的“[草稿]。。。。”的内容显示
        RBChatAlarmsUI.clearDraftShow(_selectedAlarmType, _selectecAlarmDataId);
      }

      // 输入框获得焦点
      RBChatChattingContentPaneUI.foucusToInputContent();

      // 取消未读标识的显示（如果已显示未读标识的话）
      //setOnlineVisitorUnread(visitorId, false);
      this.resetUnread(alarmMessageType, dataId);

      // 载入存放在本地JS缓存中的当前visitor的聊天记录
      //this.loadChatHistoryFromLocalCache(alarmMessageType, dataId);
      // RBChatChattingContentPaneUI.loadChatHistoryFromLocalCache(
      //   alarmMessageType,
      //   dataId
      // );

      // 尝试加载聊天历史记录
      //this.queryChatHistoryFromServer(visitorId, true);
      RBChatChattingContentPaneUI.loadChattingHistoryFromServer(
        alarmMessageType,
        dataId
      );

      // 加载右边的详情查看功能
      RBChatRightDetailUI.showTabsForSelectedAlarm(alarmMessageType, dataId);
    }

    //// TODO just for debug!!!!!!!!!!!!!!!!!
    //SingleChattingCache.showAllCacheForDebug();
  };

  UIModule4.prototype.resetUnread_for_addFriendReq = function () {
    // ui上显示未读标识
    this.resetUnread(AlarmMessageType.addFriendRequest, LocalUserInfo.getUid());
  };

  UIModule4.prototype.addUnread_for_addFriendReq = function (unReadCountToAdd) {
    // ui上叠加显示未读标识
    this.addUnread(
      AlarmMessageType.addFriendRequest,
      LocalUserInfo.getUid(),
      unReadCountToAdd
    );
  };

  UIModule4.prototype.setUnread_for_addFriendReq = function (
    totalUnprocessedCount
  ) {
    // ui上显示未读标识
    this.setUnread(
      AlarmMessageType.addFriendRequest,
      LocalUserInfo.getUid(),
      totalUnprocessedCount
    );
  };

  /**
   * 清除"消息"列表里指定id的未读标识。
   *
   * @param dataId
   */
  UIModule4.prototype.resetUnread = function (alarmType, dataId) {
    //this.setUnread(alarmType, dataId, 0);//-99999999);
    var unReadObj = $("#alarms_li_unreadflag_" + alarmType + "_" + dataId);
    unReadObj.text(0);
    unReadObj.hide();

    // 刷新总未读alarm数的UI显示
    this.refreshAlarmsTotalUnreadCountShow();
  };

  /**
   * 增加"消息"列表里指定id的未读数标识（如果设置后该item的未读数大于0则会显示之，否则调用方法相当于hide之）。
   *
   * @param dataId 来自哪一个id
   * @param unReadCount 本次要加入的未读数量（会加到之前的未读数上）
   */
  UIModule4.prototype.addUnread = function (
    alarmType,
    dataId,
    unReadCountToAdd
  ) {
    var unReadObj = $("#alarms_li_unreadflag_" + alarmType + "_" + dataId);

    // 取出原先的未读数
    var oldUnReadNum = unReadObj.text();
    if (!oldUnReadNum) {
      oldUnReadNum = 0;
    }

    if (!unReadCountToAdd) {
      unReadCountToAdd = 0;
    }

    // 新的未读数为原未读数与数的未读数相加
    var newUnReadNum = parseInt(oldUnReadNum) + parseInt(unReadCountToAdd);

    // 新的未读数大于0则显示之
    if (newUnReadNum && newUnReadNum > 0) {
      // 设new-msg属性，从而显示出闪动效果（不过，如果前一次已设过此属性，则再次设置是不会有效果滴）
      unReadObj.addClass("new-msg");
      unReadObj.text(newUnReadNum);
      unReadObj.show();
    }
    // 否则把这个未读数组件Hide掉
    else {
      newUnReadNum = 0;
      unReadObj.text(newUnReadNum);
      unReadObj.hide();
    }

    // 刷新总未读alarm数的UI显示
    this.refreshAlarmsTotalUnreadCountShow();
  };

  /**
   * 设置"消息"列表里指定id的未读数标识（如果设置后该item的未读数大于0则会显示之，否则调用方法相当于hide之）。
   *
   * @param dataId 来自哪一个id
   * @param newTotalUnReadCount 本次要设置的新未读数量（替换之前的未读数）
   */
  UIModule4.prototype.setUnread = function (
    alarmType,
    dataId,
    newTotalUnReadCount
  ) {
    var unReadObj = $("#alarms_li_unreadflag_" + alarmType + "_" + dataId);

    if (!newTotalUnReadCount || newTotalUnReadCount < 0) {
      newTotalUnReadCount = 0;
    }

    // 新的未读数大于0则显示之
    if (newTotalUnReadCount > 0) {
      // 设new-msg属性，从而显示出闪动效果（不过，如果前一次已设过此属性，则再次设置是不会有效果滴）
      unReadObj.addClass("new-msg");
      unReadObj.text(newTotalUnReadCount);
      unReadObj.show();
    }
    // 否则把这个未读数组件Hide掉
    else {
      unReadObj.text(newTotalUnReadCount);
      unReadObj.hide();
    }

    // 刷新总未读alarm数的UI显示
    this.refreshAlarmsTotalUnreadCountShow();
  };

  ///**
  // * 设置或取消设置首页“消息”的ui上显示的新消息提示红点点。
  // *
  // * @param has true表示显示红点点，否则表示取消息显示
  // */
  //UIModule4.prototype.setOnlineUIHasMsg = function(has){
  //    var uiObj = $('#im-panel-userlist-nav-alarms');
  //    if(has){
  //        uiObj.addClass('has-msg');
  //    }
  //    else{
  //        uiObj.removeClass('has-msg');
  //    }
  //};

  /**
   * 刷新总未读alarm数的UI显示。
   */
  UIModule4.prototype.refreshAlarmsTotalUnreadCountShow = function () {
    var cntUIObj1 = $("#im-panel-userlist-wrap-alarms-allunread");
    var cnt = this.getTotalUnreadCount();
    if (cnt > 0) {
      cntUIObj1.text(cnt);
    } else {
      cntUIObj1.text(0);
    }
  };

  /**
   * 刷新item总数的UI显示，并同时决定内容UI的可见性（当Item数为0时显示空UI，否则显示正常的列表UI，提升体验）。
   */
  UIModule4.prototype.refreshAlarmsItemCountShow = function () {
    var cntUIObj1 = $("#im-panel-userlist-wrap-alarms-allitems");
    //var cntUIObj2 = $('#im-panel-userlist-currentuserscount2');

    var cnt = this.getAlarmsCount();

    if (cnt) {
      cntUIObj1.text(cnt);
      if (this.$notEmptyUIRoot.css("display") == "none") {
        this.$notEmptyUIRoot.show();
      }

      if (this.$emptyUIRoot.css("display") == "block") {
        this.$emptyUIRoot.hide();
      }
      //cntUIObj2.text(cnt);
    } else {
      cntUIObj1.text(0);
      this.$notEmptyUIRoot.hide();
      this.$emptyUIRoot.show();
      //cntUIObj2.text(0);
    }

    //var count = getAlarmsCount();
    //if (count == 0) {
    //    $('#im-panel-nouser').css({
    //        'display': 'block'
    //    });
    //}
  };

  /**
   * 获取首页“消息”列表中的item总数。
   *
   * @returns {number}
   */
  UIModule4.prototype.getAlarmsCount = function () {
    return this.$notEmptyUIRoot.children().length;
  };

  /**
   * 获取首页“消息”列表中所有item的未读总数。
   *
   * @returns {number}
   */
  UIModule4.prototype.getTotalUnreadCount = function () {
    var objArray = $("span[id^=alarms_li_unreadflag_]");

    var totalCount = 0;

    //isconsole && console.info(">>>>>>>>>>>>>>>>>>>>>>>> "+JSON.stringify(objArray));

    for (var i = 0; i < objArray.length; i++) {
      var obj = $(objArray[i]);

      //isconsole && console.info(">>>>>>>>>>>>>>>>>>>>>>>> i="+i+", obj_json="+JSON.stringify(obj));

      if (obj) {
        var unreadNumStr = obj.text();

        //isconsole && console.info(">>>>>>>>>>>>>>>>>>>>>>>> i="+i+", unreadNumStr="+unreadNumStr);
        if (unreadNumStr) {
          totalCount += parseInt(unreadNumStr);
        }
      }
    }

    return totalCount;
  };

  /**
   * 刷新列表中item的选中ui选中样式显示（根据“好友”、“群组”列表里的item选中内容保持一致！）.
   *
   * 本方法主要用于主界面，左边的主tab列表切换时，即时根据“好友”、“群组”列表里的选中情况，刷新本列表中对应item的选中样式（不然ui选中样式就不同步了哦）。
   */
  UIModule4.prototype.refreshAlarmItemSelectedUI = function () {
    var _selectedAlarmType = RBChatMainUI.getCurrentSelectedAlarmType();
    var _selectecAlarmDataId = RBChatMainUI.getCurrentSelectedAlarmDataId();

    // 当前已选中的"消息"类型为“好友”、“群组”时，才需要进行ui选中样式同步
    if (
      _selectedAlarmType === AlarmMessageType.reviceMessage ||
      _selectedAlarmType === AlarmMessageType.groupChatMessage
    ) {
      if (_selectecAlarmDataId && _selectecAlarmDataId !== "N/A") {
        // 将先将所有item的ui选中样式清除（也就是#kchat-im-panel-userlist-alarms元素的直接子li）
        var $allRosterItems = $("#kchat-im-panel-userlist-alarms li");
        $allRosterItems.removeClass("active");

        // 刷新显示对应item的选中样式（目的是与“好友”、“群组”列表里的item选中情况保持同步）
        $(
          "#alarms_li_" + _selectedAlarmType + "_" + _selectecAlarmDataId
        ).addClass("active");
      }
    }
  };

  // 新建本模块对象
  var thisModule = new UIModule4();
  // 调用初始化方法
  thisModule.init();

  return thisModule; // 此种方式用于构造器的方式
})();

/**
 * 聊天内容面板UI封装（是一个windows范围内的全局对象）。
 */

//  里面使用了getElementById，延时一下

var RBChatChattingContentPaneUI = (function () {
  // isconsole && console.log("初始化RBChatChattingContentPaneUI");
  // 常量定义：大文件图标所在的http相对目录
  var FILE_ICON_DIR =
    RBChatConfig.IM_STATIC_SERVER_ROOT_URL + "images/im_fileicons/";

  // 常量定义：表情图标所在的http相对目录
  var EMOJI_DIR = RBChatConfig.IM_STATIC_SERVER_ROOT_URL + "images/im_emoji/";
  // 常量定义：表情占位符和表示图片的映射表
  var EMOJI_MAP = {
    "[emoji_angry]": "im_emoji_1f47f.png",
    "[emoji_blush]": "im_emoji_1f60a.png",
    "[emoji_tongue]": "im_emoji_1f60b.png",
    "[emoji_sleep]": "im_emoji_1f60c.png",
    "[emoji_love]": "im_emoji_1f60d.png",
    "[emoji_cool]": "im_emoji_1f60e.png",
    "[emoji_smirk]": "im_emoji_1f60f.png",
    "[emoji_shame]": "im_emoji_1f61a.png",
    "[emoji_cute]": "im_emoji_1f61b.png",
    "[emoji_cute2]": "im_emoji_1f61c.png",

    "[emoji_1f61d]": "im_emoji_1f61d.png",
    "[emoji_1f61e]": "im_emoji_1f61e.png",
    "[emoji_1f61f]": "im_emoji_1f61f.png",

    "[emoji_1f62a]": "im_emoji_1f62a.png",
    "[emoji_1f62b]": "im_emoji_1f62b.png",
    "[emoji_1f62c]": "im_emoji_1f62c.png",
    "[emoji_1f62d]": "im_emoji_1f62d.png",
    "[emoji_1f62e]": "im_emoji_1f62e.png",
    "[emoji_1f62f]": "im_emoji_1f62f.png",

    "[emoji_1f600]": "im_emoji_1f600.png",
    "[emoji_1f601]": "im_emoji_1f601.png",
    "[emoji_1f602]": "im_emoji_1f602.png",
    "[emoji_1f603]": "im_emoji_1f603.png",
    "[emoji_1f604]": "im_emoji_1f604.png",
    "[emoji_1f605]": "im_emoji_1f605.png",
    "[emoji_1f606]": "im_emoji_1f606.png",
    "[emoji_1f607]": "im_emoji_1f607.png",
    "[emoji_1f608]": "im_emoji_1f608.png",
    "[emoji_1f609]": "im_emoji_1f609.png",
    "[emoji_1f610]": "im_emoji_1f610.png",
    "[emoji_1f611]": "im_emoji_1f611.png",
    "[emoji_1f612]": "im_emoji_1f612.png"
  };

  // 构造器（相当于java里的构造方法）

  var UIModule5 = function (argument) {
    //// 没有数据时显示的空数据提示ui根对象
    //this.$emptyUIRoot = $('#kchat-im-panel-userlist-empty-alarms');
    //// 有数据时正常显示数据的ui根对象
    //this.$notEmptyUIRoot = $('#kchat-im-panel-userlist-alarms');

    // 聊天内容显示区外层父div
    this.$chatBox = $("#im-panel-main-chatcontentpane-wrap");
    // 聊天内容显示区
    this.$chatBoxContent = $("#im-panel-main-chatcontentpane");
    // 聊天内容输入框
    this.$inputMessage = $("#im-panel-inputcontent");
    // this.$inputMessage = getElementById("im-panel-inputcontent");
    // 文本消息的发送按钮
    this.$sendMessageButton = $("#im-panel-sendbutton");

    // 用途：聊天记录目前加载到的页数（注：目前只是默认加载一定天数的记录暂未做分页，此map
    //      目前仅用于记录指定访客是否已从服务端加载聊天记录（从而防止重复加载））；
    // 结构：key=对应uid, value=任意值，即目前是只要判定在此map中存在记录就表示已从服务端加载聊天记录
    // 范围：当前主要用于一对一聊天的历史聊天记录截入防重复加载的逻辑里。
    this.chatHistoryCurrentPagesMap = {
      set: function (key, value) {
        this[key] = value;
        RBChatUtils.logToConsole(
          "[[chatHistoryCurrentPagesMap-debug]] set后：" + JSON.stringify(this),
          true
        );
      },
      get: function (key) {
        RBChatUtils.logToConsole(
          "[[chatHistoryCurrentPagesMap-debug]] get时：" + JSON.stringify(this),
          true
        );
        return this[key];
      },
      contains: function (key) {
        RBChatUtils.logToConsole(
          "[[chatHistoryCurrentPagesMap-debug]] contains时：" +
          JSON.stringify(this),
          true
        );
        return this.get(key) == null ? false : true;
      },
      remove: function (key) {
        delete this[key];
        RBChatUtils.logToConsole(
          "[[chatHistoryCurrentPagesMap-debug]] remove后：" +
          JSON.stringify(this),
          true
        );
      }
    };
  };

  /**
   * 主要的事件处理初始化方法。
   */
  UIModule5.prototype.initEventProcess = function () {
    var that = this;

    // 为了防止全局冲突，只将事件加到此div上
    // this.$inputMessage.keydown(function(event) {
    //   isconsole && console.log('keydown')
    //   // Auto-focus the current input when a key is typed
    //   if (!(event.ctrlKey || event.metaKey || event.altKey)) {
    //     if (!IMSDK.isLogined()) {
    //       //that.$inputMessage.focus();
    //       RBChatUtils.setTextFocus(that.$inputMessage);
    //     }
    //   }
    //   // When the client hits ENTER on their keyboard
    //   if (event.which === 13) {
    //     event.preventDefault();

    //     that.doSendTextMessage4IM();
    //   }
    // });

    // 鼠标点击事件
    this.$sendMessageButton.click(function () {
      that.doSendTextMessage4IM();
    });
  };

  /**
   * 初始化快捷回复的事件处理。
   */
  UIModule5.prototype.initShotcutWords = function () {
    var that = this;

    // var btnObj = $("#im-panel-main-chatcontentpane-shortwordsbtn");
    // var menuObj = $("#im-panel-main-chatcontentpane-shortwords");
    // var menuItem1Obj = $("#im-panel-main-chatcontentpane-shortwords-1");
    // var menuItem2Obj = $("#im-panel-main-chatcontentpane-shortwords-2");
    // var onlineMessageInputObj = this.$inputMessage; //$('#im-panel-inputcontent');

    // btnObj.click(function(event) {
    //   menuObj.toggle();
    //   event.stopPropagation(); //阻止冒泡（否则事件传递到body后，立即又被hide了）
    // });
    // menuItem1Obj.click(function() {
    //   // 注意：text()相当于设置innerHTML，只能用于非表单元素，而val()只能用于表单元素，别搞混了
    //   //      如果以下onlineMessageInputObj使用text()来设置值，则只会生效一次，后面的调用就没反应，所以要注意！
    //   onlineMessageInputObj.val("我正在处理紧急的事情，稍后再和您联系！");
    //   // 获得焦点，方便接着输入其它内容
    //   //RBChatUtils.setTextFocus(onlineMessageInputObj);
    //   that.foucusToInputContent();
    //   menuObj.hide();
    // });
    // menuItem2Obj.click(function() {
    //   onlineMessageInputObj.val("我有事先离开一会儿，回头再聊。");
    //   // 获得焦点，方便接着输入其它内容
    //   //RBChatUtils.setTextFocus(onlineMessageInputObj);
    //   that.foucusToInputContent();
    //   menuObj.hide();
    // });

    // 点击空白处的事件处理（希望点空白，能自动隐藏菜单层的显示）
    // $("body").click(function(event) {
    // menuObj.hide();
    // });
  };

  //## HTML5跨域文件上传组件Uoloadifive的初始化 START --------------------------------
  /**
   * 初始化HTML5文件上传组件（目前用于图片消息、大文件消息的上传功能）。
   * uploadifive的官方API文档地址：http://www.uploadify.com/documentation/
   *
   * @param usedFor 用途：“image_msg”-表示图片消息文件上传、“file_msg”-表示普通大文件消息文件上传
   */
  UIModule5.prototype.initFileUplodifive5 = function (usedFor) {
    // isconsole && console.log("上传初始化...", usedFor);
    var that = this;

    // 是否是用于图片消息的文件上传
    var isUsedForImageMsg = "image_msg" == usedFor;
    // 是否是用于普通大文件消息的文件上传
    var isUsedForFileMg = "file_msg" == usedFor;

    var $imageMsgSendBtnObj = $(
      "#im-panel-main-chat-textarea-imagemsg-uploadify"
    );

    var $fileMsgSendBtnObj = $(
      "#im-panel-main-chat-textarea-filemsg-uploadify"
    );
    //当前点击的按钮id //文件/图片
    var $destSendBtnObj = isUsedForImageMsg
      ? $imageMsgSendBtnObj
      : $fileMsgSendBtnObj;
    var logTag = isUsedForImageMsg ? "图片" : "大文件";

    // isconsole && console.log(
    //   "上传图片的地址",
    //   RBChatConfig.WEB_FILE_UPLOAD_CONTROLLER_URL_ROOT
    // );
    // isconsole && console.log(
    //   "上传的参数:action=：0-图片上传、1-普通文件上传,user_uid=" +
    //   IMSDK.getLoginInfo().loginUserId
    // );
    // uploadifive()jquery 上传api
    $destSendBtnObj.uploadifive({
      // 文件上传的后台处理URL（因uplodifive很难通过form传递参数，只能放以到URL里传过去了。不同于APP端，因Web浏览器不能计算出
      //      MD5码，所以fileName参数就不传了，文件到了服务端后由服务端去计算出MD5文件名（方便存储）就是了）
      uploadScript:
        RBChatConfig.WEB_FILE_UPLOAD_CONTROLLER_URL_ROOT +
        // 根据服务端的约定，业务类型为：0-图片上传、1-普通文件上传
        "?action=" +
        (isUsedForImageMsg ? "0" : "1") +
        "&user_uid=" +
        IMSDK.getLoginInfo().loginUserId,
      //按钮显示的文字
      buttonText: "",
      //显示的高度和宽度，默认 height 30；width 120
      height: 19,
      width: 19,
      //在浏览窗口底部的文件类型下拉菜单中显示的文本
      fileTypeDesc: "支持的文件格式：",
      //允许上传的文件后缀
      fileType: isUsedForImageMsg ? "image/*" : false, // 详见：http://www.uploadify.com/documentation/uploadifive/filetype/
      //上传文件页面中，你想要用来作为文件队列的元素的id, 默认为false  自动生成,  不带#
      //'queueID': 'fileQueue',
      //上传文件的大小限制
      fileSizeLimit: isUsedForImageMsg
        ? RBChatConfig.SEND_IMAGE_DATA_MAX_LENGTH
        : RBChatConfig.SEND_FILE_DATA_MAX_LENGTH,
      //上传数量
      queueSizeLimit: 1000,
      //选择文件后自动上传
      auto: true,
      //设置为true将允许多文件上传
      multi: false,
      // 返回一个错误，选择文件的时候触发
      onError: function (errorType, file) {
        RBChatUtils.logToConsole(
          "【" +
          logTag +
          "上传】>>>>>>>>>>>>>>>>>>>. 文件上传出错了，errorCode=" +
          errorType
        );

        var errorMsg = "NA";
        // Get the error message
        switch (errorType) {
          case "404_FILE_NOT_FOUND":
            errorMsg = "404 Error";
            break;
          case "403_FORBIDDEN":
            errorMsg = "403 Forbidden";
            break;
          case "FORBIDDEN_FILE_TYPE":
            errorMsg = "Forbidden File Type";
            break;
          case "FILE_SIZE_LIMIT_EXCEEDED":
            errorMsg =
              "您要发送的" +
              logTag +
              '太大了（<strong><font color="#f00">最大允许 ' +
              (isUsedForImageMsg
                ? RBChatConfig.SEND_IMAGE_DATA_MAX_LENGTH
                : RBChatConfig.SEND_FILE_DATA_MAX_LENGTH) +
              "</font></strong>），本次发送已被取消！";
            break;
          default:
            errorMsg = "Unknown Error";
            break;
        }

        //alert(logTag+'上传出错，'+errorMsg);
        RBChatDialogHelper.showAlertDialog_WARN(
          "上传出错",
          logTag + "上传出错，" + errorMsg
        );

        // 关闭文件上传提示UI的显示（之所有用延迟关闭，是因为uploadifive控件的设计时，onError调用后，会接着调用onUpload函数，
        // 这样的话，就会导致错误提示显示完成后，UI上确还显示着文件正在上传的信息，这就不合适了！）
        that.refreshForFileUploadCompleteLazy(30);
      },
      onUpload: function (file) {
        // isconsole && console.log("onUpload");
        //'onSelect': function(file) {

        RBChatUtils.logToConsole(
          "【" +
          logTag +
          "上传】>>>>>>>>>>>>>>>>>>>>>> onUploadStart,file=" +
          file
        );

        // 没有选中聊天对象，就不应进行文件上传了，直接取消本次上传
        if (!that.send4IMCheck()) {
          // stop 不能清空文件队列，用cancel合适
          $destSendBtnObj.uploadifive("clearQueue");
          return;
        }

        that.refreshForFileUploadHint(logTag + "正在上传中, 请稍候...");
      },
      //检测FLASH失败调用
      onFallback: function () {
        //alert("您的浏览器不支持HTML5, 无法实现"+logTag+"上传！");
        RBChatDialogHelper.showAlertDialog_INFO(
          "友情提示",
          "您的浏览器不支持HTML5, 无法实现" + logTag + "上传！"
        );
      },
      //上传成功后执行
      onUploadComplete: function (file, data) {
        // isconsole && console.log("onUploadComplete", onUploadComplete);
        // 必须要加这一条，不然下次上传会提示上次的未完成，不能再上传（数量限制），这
        // 可能中uplodifive的bug，之前swf版本本方法中是不需要单独处理的！！
        $destSendBtnObj.uploadifive("clearQueue");

        // 服务端在文件上传完成后返回的JSON对象，请务必与服务端的文件上传接口中返回的参数保持一致（详见服务端：FileUploader4Web.java）！
        var objFromServer = JSON.parse(data);
        RBChatUtils.logToConsole(
          "【" +
          logTag +
          "上传】 文件上传成功，服务端返回的data.fileNameMD5=" +
          objFromServer.fileNameMD5
        );
        that.refreshForFileUploadHint(logTag + "上传成功！");

        // 文件已上传到http成功，可以发送消息给对方了
        if (isUsedForImageMsg) {
          // 图片消息的发送
          that.doSendImageMessage4IM(objFromServer.fileNameMD5);
        } else {
          // 普通大文件消息的发送
          that.doSendFileMessage4IM(
            objFromServer.fileName,
            objFromServer.fileMd5,
            objFromServer.fileLength
          );
        }

        that.refreshForFileUploadComplete();
      },
      onUploadFile: function (file) {
        // isconsole && console.log("onUploadFile");
        //RBChatChattingContentPaneUI.refreshForFileUploadHint('文件正在上传中, 请稍候...');
        RBChatUtils.logToConsole(
          "【" +
          logTag +
          "上传】onUploadFile> The file " +
          file.name +
          " finished processing."
        );
      }
    });
  };

  UIModule5.prototype.refreshForFileUploadHint = function (hint) {
    var fileUploadHintUIObj = $("#im-panel-main-chat-textarea_fileuphint");

    fileUploadHintUIObj.text(hint);
    fileUploadHintUIObj.show();
  };

  /**
   * 在指定的延迟后，关闭文件上传提示控件的UI显示。
   *
   * @param timeout
   */
  UIModule5.prototype.refreshForFileUploadCompleteLazy = function (timeout) {
    var fileUploadHintUIObj = $("#im-panel-main-chat-textarea_fileuphint");
    setTimeout(function () {
      fileUploadHintUIObj.hide();
      fileUploadHintUIObj.text("");
    }, timeout);
  };

  UIModule5.prototype.refreshForFileUploadComplete = function () {
    this.refreshForFileUploadCompleteLazy(2500);
  };
  // ## HTML5跨域文件上传组件Uoloadifive的初始化 END --------------------------------

  // ## 表情操作面板及功能的初始化 STAR ---------------------------------------------
  /**
   * 初始化表情相关的事件处理。
   */
  UIModule5.prototype.initEmoji = function () {
    // var emojiPopObj = $("#im-panel-main-chat-textarea_emojipopup");
    // var emojiOpenBtnObj = $("#im-panel-main-chat-textarea_emojiopenbtn");
    // isconsole && console.log("11111111111111111emojiOpenBtnObj", emojiOpenBtnObj);
    // 点情表情打开按钮则打开表情择面板

    // emojiOpenBtnObj.on("click", function() {
    //   isconsole && console.log('11112')
    //   emojiPopObj.toggle();
    // });

    // emojiOpenBtnObj.click(function() {
    //   emojiPopObj.toggle();
    // });

    // 为每一个表情增加点击事件
    // $(".emoji_li").click(function() {
    //   var inputObj = $("#im-panel-inputcontent");
    //   inputObj.val(inputObj.val() + $(this).attr("id"));

    //   // 获得焦点，方便接着输入其它内容
    //   RBChatUtils.setTextFocus(inputObj);
    // });

    // 添加事件保证点击空白的地方则表情选择面板消失
    // document.body.onclick = function(e) {
    //   //document.body.onmousedown = function (e) {
    //   e = e || window.event;
    //   var target = e.target || e.srcElement;
    //   if (
    //     target.id != "im-panel-main-chat-textarea_emojipopup" &&
    //     target.id != "im-panel-main-chat-textarea_emojiopenbtn"
    //   ) {
    //     emojiPopObj.hide();
    //   }
    // };
  };

  UIModule5.prototype.replaceEmojiPlaceholderToHTML = function (
    contentWithEmojiPlaceholder
  ) {
    if (contentWithEmojiPlaceholder) {
      // 匹配表情占位符，占位符形如“[emoji_cry]”
      var m = contentWithEmojiPlaceholder.match(/\[[^\[|^\]]+\]/g);
      if (m) {
        for (var i in m) {
          // 映射表中存在这个表情吗？
          if (EMOJI_MAP[m[i]]) {
            // m[i]的值将形如“[emoji_cry]”
            // 将占位符替换成img的形式，以便在html中显示出来
            contentWithEmojiPlaceholder = contentWithEmojiPlaceholder.replace(
              m[i],
              '<img src="' +
              (EMOJI_DIR + EMOJI_MAP[m[i]]) +
              '" width="20" style="display: inline;vertical-align: text-bottom;">'
            );
          }
        }
      }
    }
    return contentWithEmojiPlaceholder;
  };
  // ## 表情操作面板及功能的初始化 END ----------------------------------------------

  /**
   * 初始化清空聊天界面的事件处理。
   */
  UIModule5.prototype.initClearChatContents = function () {
    var clearBtnObj = $("#im-panel-main-chat-textarea_clearbtn");
    var that = this;

    // 点情表情打开按钮则打开表情择面板
    clearBtnObj.click(function () {
      //** 【1】先清空聊天界面
      that.setChatPaneEmpty();

      //** 【2】再清空JS消息缓存
      // 首页“消息”上选中的item数据类型
      var currentSelectedAlarmType = RBChatMainUI.getCurrentSelectedAlarmType();
      // 首页“消息”上选中的item数据id值
      var currentSelectedAlarmDataId = RBChatMainUI.getCurrentSelectedAlarmDataId();
      // 选中的是一对一好友聊天类型的消息、陌生人/临时聊天类型的消息
      if (
        currentSelectedAlarmType == AlarmMessageType.reviceMessage ||
        currentSelectedAlarmType == AlarmMessageType.tempChatMessage
      ) {
        // 同时从JS缓存中请除与此用户的聊天数据（此时首页“消息”选中item的id值就是聊天对象的uid）
        SingleChattingCache.removeChatCache(currentSelectedAlarmDataId);
      }
    });
  };



  /**
   * 插入多条聊天消息到在线聊天的消息面板中。
   *
   * @param multiChatMsgEntity Array[ChatMsgEntity对象]数组
   * @param needPrepend true表示插入被选元素的开头，否则插入被选元素的末尾
   */
  UIModule5.prototype.insertChatItems = function (
    multiChatMsgEntity,
    needPrepend
  ) {
    if (multiChatMsgEntity) {
      //标准的for循环：遍历 Array[ChatMsgEntity对象] 数组
      for (var i = 0; i < multiChatMsgEntity.length; i++) {
        this.insertChatItemWithP(multiChatMsgEntity[i], needPrepend);
      }
    } else {
      RBChatUtils.logToConsole(
        "【UI处理】insertChatItems无法完成，原因：multiP=" + multiChatMsgEntity
      );
    }
  };

  /**
   * 插入一条聊天消息到在线聊天的消息面板中。
   *
   * @param chatMsgEntity ChatMsgEntity对象（见：rbchat_cache.js文件）
   * @param needPrepend true表示插入被选元素的开头，否则插入被选元素的末尾
   */
  UIModule5.prototype.insertChatItemWithP = function (
    chatMsgEntity,
    needPrepend
  ) {
    var isme = this.isMyselfChatData4IM(chatMsgEntity);

    // 内容为空就不需要显示在界面上
    if (chatMsgEntity.text) {
      var timeToShow = chatMsgEntity.date
        ? RBChatUtils.getTimeStringAutoShort(chatMsgEntity.date, true)
        : RBChatUtils.getTimeStringAutoShort(
          RBChatUtils.getCurrentUTCTimestamp(),
          true
        );

      // 插入一条系统消息显示到消息面板上
      if (chatMsgEntity.msgType == MsgType.TYPE_SYSTEAM$INFO)
        // 群聊系统指令的ui是单独的样式
        this.insertChatItemForSysteminfo(
          chatMsgEntity.text,
          timeToShow,
          needPrepend
        );
      // 插入一条普通聊天消息显示到消息面板上
      else {
        this.insertChatItem(
          chatMsgEntity.uid,
          chatMsgEntity.msgType,
          isme ? "" : chatMsgEntity.name,
          timeToShow,
          chatMsgEntity.text,
          isme,
          needPrepend
        );
      }
    }
  };

  /**
   * 插入一条聊天消息到在线聊天的消息面板中。
   *
   * @param uid 消息发起者的uid
   * @param messageType 消息类型
   * @param nickName 昵称
   * @param showTime 消息接收时间
   * @param messageContent 消息内容
   * @param isMe 是否是我自已发出的消息
   * @param needPrepend true表示插入被选元素的开头，否则插入被选元素的末尾
   */
  UIModule5.prototype.insertChatItem = function (
    uid,
    messageType,
    nickName,
    showTime,
    messageContent,
    isMe,
    needPrepend
  ) {
    var html = "";

    // TODO  以下按协议类型进行的区分逻辑，进一步要来实现哦！！！！！

    // 普通的聊天消息
    //else
    {
      // 将聊天消息中的表情占位符替换成HTML的img元素，便能在消息气泡里显示表情图标
      messageContent = this.replaceEmojiPlaceholderToHTML(messageContent);

      // 按messageType来区别是图片消息、文本消息
      var contentHTML = "";
      var cssExtra = null;

      // 图片消息的显示逻辑处理
      if (messageType == MsgType.TYPE_IMAGE) {
        contentHTML =
          '<a target="_blank" href="' +
          RBChatUtils.getImageDownloadURL(messageContent, false) +
          '">' +
          '   <img class="msg-image" src="' +
          RBChatUtils.getImageDownloadURL("th_" + messageContent, false) +
          '">' +
          "</a>";
        cssExtra = "chat-info_imagemsg";
      }
      // 语音留言消息的显示逻辑处理
      else if (messageType == MsgType.TYPE_VOICE) {
        contentHTML =
          '<audio src="' +
          RBChatUtils.getVoiceDownloadURL(messageContent, false) +
          '" preload="metadata" controls="controls"></audio>';
        cssExtra = "chat-info_voicemsg";
      }
      // 大文件消息的显示逻辑处理
      else if (messageType == MsgType.TYPE_FILE) {
        // 大文件消息的messageContent中存放的就是FileMeta对象
        // （详见创建代码：rbchat_cache.js中的createChatMsgEntity_COME_FILE(..)函数）
        var fileMeta = JSON.parse(messageContent);

        // 文件名
        var fileName = fileMeta.fileName;
        // 文件md5码
        var fileMd5 = fileMeta.fileMd5;
        // 文件大小
        var fileLength = fileMeta.fileLength;

        var httpDownloadURL = RBChatUtils.getBigFileDownloadURL(
          fileMd5,
          fileName
        );
        var imgUrl = FILE_ICON_DIR + this.getBigFileIcon(fileName);

        contentHTML =
          '<a href="' +
          httpDownloadURL +
          '" class="chat-msg-file-pic">' +
          '   <img src="' +
          imgUrl +
          "\" title='" +
          fileName +
          "'>" +
          "</a>" +
          '<div class="chat-msg-file-info">' +
          "   <h4 title='" +
          fileName +
          "'>" +
          fileName +
          "</h4>" +
          "   <p><span>" +
          RBChatUtils.getConvenientFileSize(fileLength, 100) +
          "</span></p>" +
          "</div>" +
          // 自已发出的大文件消息就不需要显示这个“下载图标”了
          (isMe
            ? ""
            : '<div class="chat-msg-file-down">' +
            '   <a href="' +
            httpDownloadURL +
            "\" title='" +
            fileName +
            "'></a>" +
            "</div>");

        cssExtra = "chat-info_bigfilemsg";
      }
      // 短视频消息的显示逻辑处理
      else if (messageType == MsgType.TYPE_SHORTVIDEO) {
        // 大文件消息的messageContent中存放的就是FileMeta对象
        // （详见创建代码：rbchat_cache.js中的createChatMsgEntity_COME_SHORTVIDEO(..)函数）
        var fileMeta = JSON.parse(messageContent);

        // 文件名
        var fileName = fileMeta.fileName;
        // 文件md5码
        var fileMd5 = fileMeta.fileMd5;
        // 文件大小
        var fileLength = fileMeta.fileLength;

        var httpDownloadURL = RBChatUtils.getShortVideoDownloadURL(
          fileName,
          fileMd5
        );

        // 视频的时长在文件名里就可以取到
        var duration = RBChatUtils.getDurationFromVoiceFileName(fileName);

        contentHTML =
          '<a target="_blank" href="' +
          httpDownloadURL +
          '">' +
          // 视频预览图片
          '   <img class="chat-msg-video-thumbimg" src="' +
          RBChatUtils.getShortVideoThumbDownloadURL(fileMd5 + ".jpg", fileMd5) +
          '">' +
          // 视频播放图标
          '   <img class="chat-msg-video-playicon" src="images/common_short_video_player_continue_play_ico_nor.png">' +
          '   <span class="chat-msg-video-info">时长: ' +
          duration +
          "''</span>" +
          "</a>";
        cssExtra = "chat-info_shortvideomsg";
      }
      // 名片消息的显示逻辑处理
      else if (messageType == MsgType.TYPE_CONTACT) {
        // 名片消息的messageContent中存放的就是ContactMeta对象
        // （详见创建代码：rbchat_cache.js中的createChatMsgEntity_COME_CONTACT(..)函数）
        var contactMeta = JSON.parse(messageContent);

        // 名片用户的uid
        var theUid = contactMeta.uid;
        // 名片用户的昵称
        var theNickname = contactMeta.nickName;

        contentHTML =
          '<a href="javascript:void(0);" class="chat-msg-contact-pic" onclick="javascript:RBChatDialogHelper.showUserInfoFromServer(false, null, ' +
          theUid +
          ', null);return false;">' +
          '    <img src="' +
          RBChatUtils.getUserAvatarDownloadURL(theUid, false) +
          '" title="点击查看[' +
          theNickname +
          ']的名片信息！"/>' +
          "</a>" +
          '<div class="chat-msg-contact-info">' +
          '    <h4 title="[' +
          theNickname +
          ']的名片">' +
          theNickname +
          "</h4>" +
          "    <p><span>UID: " +
          theUid +
          "</span></p>" +
          "</div>" +
          '<div class="chat-msg-contact-down">' +
          '    <a href="#" title="点击查看' +
          theNickname +
          '的名片信息！" onclick="javascript:RBChatDialogHelper.showUserInfoFromServer(false, null, ' +
          theUid +
          ', null);return false;"></a>' +
          "</div>" +
          '<div class="chat-msg-contact-bottom">' +
          "    <span>个人名片</span>" +
          "</div>";

        cssExtra =
          (isMe ? "chat-info_ex_lightbg_r " : "chat-info_ex_lightbg_l ") +
          "chat-info_contactmsg";
      }
      // 位置消息的显示逻辑处理
      else if (messageType == MsgType.TYPE_LOCATION) {
        // 名片消息的messageContent中存放的就是LocationMeta对象
        // （详见创建代码：rbchat_cache.js中的createChatMsgEntity_COME_LOCATION(..)函数）
        var locationMeta = JSON.parse(messageContent);

        // 位置主描述
        var locationTitle = locationMeta.locationTitle;
        // 位置详细描述
        var locationContent = locationMeta.locationContent;
        // 经度
        var longitude = locationMeta.longitude;
        // 纬度
        var latitude = locationMeta.latitude;

        // 注意：onclick中的js函数参数无法直接传locationMeta对象，所以只能先传单参，再到函数中组合成LocationMeta对象
        contentHTML =
          '<a href="javascript:void(0);" class="chat-msg-location-pic" onclick="javascript:RBChatDialogHelper.showLocationViewDialog(\'' +
          locationTitle +
          "','" +
          locationContent +
          "'," +
          longitude +
          "," +
          latitude +
          ');return false;">' +
          '    <img class="chat-msg-location-pic-contentimg" src="' +
          RBChatUtils.getLocationPreviewImgDownloadURL(longitude, latitude) +
          '" title="经度：' +
          longitude +
          ", 纬度：" +
          latitude +
          '">' +
          '    <img class="chat-msg-location-pic-flagimg" src="../images/chatting_location_current_pin_medium_icon.png">' +
          "</a>" +
          '<div class="chat-msg-location-info"><h4>' +
          locationTitle +
          "</h4>" +
          "    <p><span>" +
          locationContent +
          "</span></p>" +
          "</div>";

        cssExtra =
          (isMe ? "chat-info_ex_lightbg_r " : "chat-info_ex_lightbg_l ") +
          "chat-info_locationmsg";
      } else if (
        messageType == MsgType.TYPE_GIFT$GET ||
        messageType == MsgType.TYPE_GIFT$SEND
      ) {
        contentHTML = "[不支持礼物消息，请在APP产品中打开]";
      } else {
        contentHTML = messageContent;
      }

      // 准备好在线用户的html
      html =
        "<div class='chat-item'>" +
        "    <div class='chat-item-avatar " +
        (isMe ? "chat-item-avatar-r" : "chat-item-avatar-l") +
        "'>" +
        "        <img src='../images/default_local_avatar.png'>" +
        "        <img title='" +
        (isMe ? "点击头像，查看我的个人信息" : "点击头像，查看用户信息") +
        "' src='" +
        RBChatUtils.getUserAvatarDownloadURL(uid, false) +
        "' onclick='javascript:RBChatDialogHelper.showUserInfoFromServer(false, null, " +
        uid +
        ", null);'>" +
        "    </div>" +
        "    <div class='" +
        (isMe ? "chat-right" : "chat-left") +
        "'>" +
        "        <div class='chat-item-info'>" +
        //+ "          <span class=\'name\'> " + nickName + (isMe ? '' : ' -') + "</span>"
        "            <span class='name' title='" +
        nickName +
        "'></span>" +
        "            <time>" +
        showTime +
        "</time>" +
        "        </div>" +
        "        <div class='chat-info " +
        (cssExtra ? " " + cssExtra : "") +
        "'>" +
        contentHTML +
        "</div>" +
        "    </div>" +
        "</div>";
    }

    // 无条件尝试清除空数据UI的显示（该UI只应在没有聊天数据时显示）
    this.clearChatPaneEmpty();

    // 添加到消息界面
    if (needPrepend) this.$chatBoxContent.prepend(html);
    // 插入被选元素的开头
    else this.$chatBoxContent.append(html); // 插入被选元素的末尾

    this.scrollToBottom4IM();
  };

  /**
   * 插入一条系统通知（消息）到聊天内容显示面板中。
   *
   * @param sysinfo 要显示的系统通知内容（本参数可为空，为空时将不显示通知内容）
   * @param timeToShow 要显示的时间（本参数可为空，为空时将不显示时间）
   * @param needPrepend true表示插入被选元素的开头，否则插入被选元素的末尾
   */
  UIModule5.prototype.insertChatItemForSysteminfo = function (
    sysinfo,
    timeToShow,
    needPrepend
  ) {
    // 准备好html
    var html =
      '<div class="system-info">' +
      ////+   sysinfo
      ////+'<span style="padding: 2px 10px 2px 10px;background: rgba(180,180,180,0.6);color: #fff; border-radius: 10px;">'+sysinfo+'</span>'
      ////+'<span style="padding: 2px 10px 2px 10px;color: #b2b2b2; border-radius: 10px;">'+sysinfo+'</span>'
      //+'  <span>'+sysinfo+'</span>'
      "  <div>" +
      (sysinfo ? "<span>" + sysinfo + "</span>" : "") +
      (timeToShow
        ? '<span class="system-info-time">' + timeToShow + "</span>"
        : "") +
      "  </div>" +
      "</div>";

    // 无条件尝试清除空数据UI的显示（该UI只应在没有聊天数据时显示）
    this.clearChatPaneEmpty();

    // 添加到消息界面
    if (needPrepend) this.$chatBoxContent.prepend(html);
    // 插入被选元素的开头
    else this.$chatBoxContent.append(html); // 插入被选元素的末尾
  };

  /**
   * 将与指定用户的聊天记加载标记清空（这主要用于删除好友这样的功能中，）。
   *
   * @param uid
   */
  UIModule5.prototype.removeSingleChatHistoryCurrentPages = function (uid) {
    this.chatHistoryCurrentPagesMap.remove(uid);
  };

  /**
   * 清空聊天消息内容显示面板内容。
   */
  UIModule5.prototype.clearChatPane = function () {
    this.$chatBoxContent.empty();
  };

  /**
   * 设置聊天消息内容显示面板内容为空UI（主要用于没有聊天数据时，显示友好提示，提升体验）。
   */
  UIModule5.prototype.setChatPaneEmpty = function () {
    var emptyHTML =
      "<div id='im-panel-main-chatcontentpane-empty' class='kchat-talk-list-empty'>" +
      "	<i class='icon-talk1' style='font-size: 60px;'></i>" +
      "	<p>暂无聊天记录</p>" +
      "</div>";
    this.clearChatPane();
    this.$chatBoxContent.append(emptyHTML);
  };

  /**
   * 当前聊天消息内容显示面板中，显示的内容是否为空数据提示UI.
   *
   * @returns {boolean} true表示是，否则不是
   */
  UIModule5.prototype.isChatPaneEmptyShow = function () {
    if ($("#im-panel-main-chatcontentpane-empty").length > 0) {
      return true;
    } else {
      return false;
    }
  };

  /**
   * 清除当前聊天消息内容显示面板中的空数据提示UI（此UI只应显示在无聊天数据时）。
   */
  UIModule5.prototype.clearChatPaneEmpty = function () {
    if (this.isChatPaneEmptyShow()) {
      this.clearChatPane();
    }
  };

  //hide right content menu
  UIModule5.prototype.hideRightChatContent = function () {
    $(".kchat-im-panel-main").css({
      display: "none"
    });

    //$('.im-panel-right-main, .im-panel-right-mainImage, .im-panel-right-mainTitle').css({
    //    'display': 'block'
    //});

    d.getElementById("IM-chat-visitorName").innerHTML = "";
  };

  UIModule5.prototype.showRightChatContent = function () {
    $(".kchat-im-panel-main").css({
      display: "flex"
    });

    //$('.im-panel-right-mainImage, .im-panel-right-mainTitle').css({
    //    'display': 'none'
    //});
  };

  /**
   * 返回消息输入框的内容。
   *
   * @returns {*}
   * @since 2.0
   */
  UIModule5.prototype.getInputContent = function () {
    return this.$inputMessage.val();
  };

  /**
   * 消息输入框的内容是否为空。
   *
   * @returns {boolean}
   * @since 2.0
   */
  UIModule5.prototype.isInputContentEmpty = function () {
    return RBChatUtils.isStringEmpty(this.getInputContent());
  };

  /**
   * 设置消息输入框的内容。
   *
   * @param text
   * @since 2.0
   */
  UIModule5.prototype.setInputContent = function (text) {
    if (text) this.$inputMessage.val(text);
  };

  /**
   * 清空消息输入框内容。
   *
   * @since 2.0
   */
  UIModule5.prototype.clearInputContent = function () {
    this.$inputMessage.val("");
  };

  /**
   * 让输入框获得焦点。
   *
   * @since 2.0
   */
  UIModule5.prototype.foucusToInputContent = function () {
    // 获得焦点，方便接着输入其它内容
    RBChatUtils.setTextFocus(this.$inputMessage);
  };

  /**
   * 是否是“我”自已发出的消息。
   * 这是相对于“收到”的消息而言，“我”的意义只要用于界面上的消息显示逻辑中。
   *
   * @param chatMsgEntity
   * @returns {boolean}
   */
  UIModule5.prototype.isMyselfChatData4IM = function (chatMsgEntity) {
    //return (p &&　p.from == IMSDK.getLoginInfo().loginUserId) ? true : false;
    return chatMsgEntity && chatMsgEntity.isOutgoing;
  };

  /**
   * 返回指定文件名对应的图标图片文件名。
   */
  UIModule5.prototype.getBigFileIcon = function (fileName) {
    var fileIcon = "file_type_unknow.png";
    var fileExtName = RBChatUtils.getFileExtName(fileName);

    if (fileExtName) {
      if ("xls" == fileExtName || "xlsx" == fileExtName)
        fileIcon = "file_type_excel.png";
      else if ("gif" == fileExtName) fileIcon = "file_type_gif.png";
      else if ("html" == fileExtName || "htm" == fileExtName)
        fileIcon = "file_type_html.png";
      else if ("jpg" == fileExtName || "jpeg" == fileExtName)
        fileIcon = "file_type_jpg.png";
      else if ("mp4" == fileExtName) fileIcon = "file_type_mp4.png";
      else if ("pdf" == fileExtName) fileIcon = "file_type_pdf.png";
      else if ("png" == fileExtName) fileIcon = "file_type_png.png";
      else if ("ppt" == fileExtName || "pptx" == fileExtName)
        fileIcon = "file_type_ppt.png";
      else if ("rar" == fileExtName) fileIcon = "file_type_rar.png";
      else if ("txt" == fileExtName) fileIcon = "file_type_txt.png";
      else if ("apk" == fileExtName) fileIcon = "file_type_apk.png";
      else if ("doc" == fileExtName || "docx" == fileExtName)
        fileIcon = "file_type_word.png";
      else if (
        "zip" == fileExtName ||
        "7z" == fileExtName ||
        "gz" == fileExtName ||
        "tar" == fileExtName
      )
        fileIcon = "file_type_zip.png";
    }

    return fileIcon;
  };

  /**
   * 让浏览器滚动条保持在最低部。
   */
  UIModule5.prototype.scrollToBottom4IM = function () {
    // this.$chatBox[0].scrollTop = this.$chatBox[0].scrollHeight; // [0]是何意？待考证
    this.$chatBox.scrollTop = this.$chatBox.scrollHeight; // [0]是何意？待考证
  };

  UIModule5.prototype.onlineCheck = function () {
    if (!IMSDK.isOnline()) {
      //alert('当前与服务器的连接已断开，请等待网络恢复后再试！');
      RBChatDialogHelper.showAlertDialog_WARN(
        "连接断开",
        "当前与服务器的连接已断开，请等待网络恢复后再试！"
      );
      return false;
    }
    return true;
  };

  UIModule5.prototype.send4IMCheck = function () {
    if (this.onlineCheck()) {
      // isconsole && console.info(
      //   ">>>>>>>>>>>>> type=" +
      //   RBChatMainUI.getCurrentSelectedAlarmType() +
      //   ", RBChatMainUI.getCurrentSelectedAlarmDataId()=" +
      //   RBChatMainUI.getCurrentSelectedAlarmDataId()
      // );


      if (
        RBChatMainUI.getCurrentSelectedAlarmType() == -1 &&
        (!RBChatMainUI.getCurrentSelectedAlarmDataId() ||
          RBChatMainUI.getCurrentSelectedAlarmDataId() === "N/A")
      ) {
        // isconsole && console.log('----------请先选中聊天对象后再发送消息！no----------------')
        alert("请先选中聊天对象后再发送消息！");
        // RBChatDialogHelper.showAlertDialog_INFO(
        //   "无法发送",
        //   "请先选中左侧列表中的聊天对象后，再发送消息！"
        // );
        return false;
      }
      return true;
    }
    return false;
  };

  /**
   * 发送普通文本聊天消息的实施方法。
   */
  UIModule5.prototype.doSendTextMessage4IM = function () {
    // var message = this.$inputMessage.val().trim();
    // var message = this.getInputContent().trim();
    // var message = localStorage.getItem("sendMsg");
    var message = window.$store.state.user.curMsg;
    // isconsole && console.log("要发送的message", message);

    var that = this;
    if (!this.send4IMCheck()) return;
    // 执行真正的消息/指令发送逻辑

    // socket.io发送消息方法
    // console.log('message', message)
    // console.log('MsgType.TYPE_TEXT', MsgType.TYPE_TEXT)

    console.log('a-message', message)
    console.log('a-MsgType.TYPE_TEXT', MsgType.TYPE_TEXT)

    this.doSendMessageImpl(message, MsgType.TYPE_TEXT, function () {
      // 清空输入框
      // im页面发送数据存入vuex，并监听变化同步视图，这里清除，
      window.$store.commit("user/saveCurMsg", "");
      // var message2 = window.$store.state.user.curMsg;

      // isconsole && console.log("message2", message2);
      // that.$inputMessage.val("");
    });
  };

  /**
   * 发送图片聊天消息的实施方法。
   */
  UIModule5.prototype.doSendImageMessage4IM = function (fileNameWithMD5) {
    //var that = this;

    if (!fileNameWithMD5) {
      //alert('没有要发送的图片！');
      RBChatDialogHelper.showAlertDialog_INFO("友情提示", "没有要发送的图片！");
      return;
    }

    if (!this.send4IMCheck()) return;

    // 执行真正的消息/指令发送逻辑
    this.doSendMessageImpl(fileNameWithMD5, MsgType.TYPE_IMAGE, null);
  };

  /**
   * 发送大文件聊天消息的实施方法。
   */
  UIModule5.prototype.doSendFileMessage4IM = function (
    fileName,
    fileMd5,
    fileLength
  ) {
    //var that = this;

    if (!fileName && !fileMd5 && !fileLength) {
      //alert('无效的参数，无法开始发送大文件消息(fileName='+fileName+', fileMd5='+fileMd5+', fileLength='+fileLength+')！');
      RBChatDialogHelper.showAlertDialog_WARN(
        "无法发送",
        "无效的参数，无法开始发送大文件消息(fileName=" +
        fileName +
        ", fileMd5=" +
        fileMd5 +
        ", fileLength=" +
        fileLength +
        ")！"
      );
      return;
    }

    if (!this.send4IMCheck()) return;

    // 根据RainbowChat的多端约定，文件消息的消息体内容就是这个完整的FileMeta
    // 对象的JSON文件信息（见：rbchat_cache.js文件中的Factory.prototype.createChatMsgEntity_COME_FILE 函数）
    var fileMeta = {
      /** 文件名 */
      fileName: fileName,
      /** 文件md5码 */
      fileMd5: fileMd5,
      /** 文件长度（单位：字节） */
      fileLength: fileLength
    };

    // 执行真正的消息/指令发送逻辑
    this.doSendMessageImpl(JSON.stringify(fileMeta), MsgType.TYPE_FILE, null);
  };

  /**
   * 发送“位置”聊天消息的实施方法。
   */
  UIModule5.prototype.doSendLocationMessage4IM = function (
    locationTitle,
    locationContent,
    longitude,
    latitude,
    fn_sucess_send
  ) {
    if (!locationTitle && !locationContent && !longitude && !latitude) {
      RBChatDialogHelper.showAlertDialog_WARN(
        "无法发送",
        "无效的参数，无法开始发送位置消息(locationTitle=" +
        locationTitle +
        ", locationContent=" +
        locationContent +
        ", longitude=" +
        longitude +
        ", latitude=" +
        latitude +
        ")！"
      );
      return;
    }

    if (!this.send4IMCheck()) return;

    // 根据RainbowChat的多端约定，文件消息的消息体内容就是这个完整的LocationMeta
    // 对象的JSON文件信息（见：rbchat_cache.js文件中的Factory.prototype.createChatMsgEntity_COME_LOCATION 函数）
    var locationMeta = {
      /** 位置主描述 */
      locationTitle: locationTitle,
      /** 位置详细描述 */
      locationContent: locationContent,
      /** 经度 */
      longitude: longitude,
      /** 纬度 */
      latitude: latitude,
      /** 地图预览图缓存文件名（此字段目前仅用于app产品中，对于web产品而言暂作保留字段，未实际使用之） */
      prewviewImgFileName: null
    };

    // 执行真正的消息/指令发送逻辑
    this.doSendMessageImpl(
      JSON.stringify(locationMeta),
      MsgType.TYPE_LOCATION,
      fn_sucess_send
    );
  };

  /**
   * 发送“名片”聊天消息的实施方法。
   */
  UIModule5.prototype.doSendContactMessage4IM = function (
    theUid,
    theNickname,
    fn_sucess_send
  ) {
    if (!theUid && !theNickname) {
      RBChatDialogHelper.showAlertDialog_WARN(
        "无法发送",
        "无效的参数，无法开始发送名片消息(theUid=" +
        theUid +
        ", theNickname=" +
        theNickname +
        ")！"
      );
      return;
    }

    if (!this.send4IMCheck()) return;

    // 根据RainbowChat的多端约定，文件消息的消息体内容就是这个完整的ConcatMeta
    // 对象的JSON文件信息（见：rbchat_cache.js中的Factory.prototype.createChatMsgEntity_COME_CONTACT 函数）
    var contactMeta = {
      /** 名片人员的uid */
      uid: theUid,
      /** 名片人员的昵称 */
      nickName: theNickname
    };

    // 执行真正的消息/指令发送逻辑
    this.doSendMessageImpl(
      JSON.stringify(contactMeta),
      MsgType.TYPE_CONTACT,
      fn_sucess_send
    );
  };
  // 发送消息方法
  UIModule5.prototype.doSendMessageImpl = function (
    msgContent,
    msgType,
    fn_callback_after_send_sucess
  ) {
    var currentSelectedAlarmType = RBChatMainUI.getCurrentSelectedAlarmType();
    var currentSelectedAlarmDataId = RBChatMainUI.getCurrentSelectedAlarmDataId();



    // 发送的是好友聊天类型的消息
    if (currentSelectedAlarmType == AlarmMessageType.reviceMessage) {
      // 回调中的msgBody值，详见：http://docs.52im.net/extend/docs/api/rainbowchatserver4_pro/com/x52im/rainbowchat/im/dto/MsgBody4Friend.html
      MessageHelper.sendMessage(
        msgType,
        currentSelectedAlarmDataId,
        msgContent,
        function (isSucess, msgBody) {
          if (isSucess) {
            //// 清空输入框
            //that.$inputMessage.val('');
            if (fn_callback_after_send_sucess) fn_callback_after_send_sucess();

            var friendUid = currentSelectedAlarmDataId;
            var ree = RosterProvider.getFriendInfoByUid(friendUid);

            // 自已发出的消息，也要显示在相应的UI界面上
            var alarmMessageDTO = AlarmsProvider.createChatMsgAlarmForLocal(
              msgBody.ty,
              msgBody.m,
              ree.nickname,
              friendUid
            );
            var chatMsgEntity = ChatMsgEntity.prepareSendedMessage(
              msgBody.m,
              0,
              null,
              msgType
            );

            // 将此条消息存入缓存并在UI上显示
            RBChatMainUI.processRecivedMessage(
              true,
              false,
              alarmMessageDTO,
              chatMsgEntity
            );



          }
        }
      );
    }
    // 发送的是陌生人/临时聊天类型的消息
    else if (currentSelectedAlarmType == AlarmMessageType.tempChatMessage) {
      // 回调中的msgBody值，详见：http://docs.52im.net/extend/docs/api/rainbowchatserver4_pro/com/x52im/rainbowchat/im/dto/MsgBody4Guest.html
      TMessageHelper.sendGuestMessage(
        msgType,
        currentSelectedAlarmDataId,
        msgContent,
        function (isSucess, msgBody) {
          if (isSucess) {
            //// 清空输入框
            //that.$inputMessage.val('');
            if (fn_callback_after_send_sucess) fn_callback_after_send_sucess();

            var guestUid = currentSelectedAlarmDataId;

            // 自已发出的消息，也要显示在相应的UI界面上
            var alarmMessageDTO = AlarmsProvider.createATempChatMsgAlarmForLocal(
              msgBody.ty,
              msgBody.m,
              null, //msgBody.nickName// 这个字段值就是对方的nickname，但在web端不太好取，而此处可以设为null的
              // 逻辑是因为本地发出的消息必定是选中了已存在首页陌生人“消息”item，所以此处为null地无谓（因为刷新item时不需要刷新title）
              guestUid
            );
            var chatMsgEntity = ChatMsgEntity.prepareSendedMessage(
              msgBody.m,
              0,
              null,
              msgType
            );
            // isconsole && console.log("111陌生人消息存入缓存");
            // 将此条消息存入缓存并在UI上显示
            RBChatMainUI.processRecivedMessage(
              true,
              false,
              alarmMessageDTO,
              chatMsgEntity
            );


          }
        }
      );
    }
    // 发送的是群聊消息
    else if (currentSelectedAlarmType == AlarmMessageType.groupChatMessage) {
      // isconsole && console.log('msgContent',msgContent)
      // isconsole && console.log('msgType',msgType)
      // isconsole && console.log('fn_callback_after_send_sucess',fn_callback_after_send_sucess)

      // 回调中的msgBody值，详见：http://docs.52im.net/extend/docs/api/rainbowchatserver4_pro/com/x52im/rainbowchat/im/dto/MsgBody4Group.html
      GMessageHelper.sendGroupMessage(
        msgType,
        currentSelectedAlarmDataId,
        msgContent,
        function (isSucess, msgBody, currentChattingGe) {


          if (isSucess) {
            //// 清空输入框
            //that.$inputMessage.val('');
            if (fn_callback_after_send_sucess) fn_callback_after_send_sucess();

            var gid = currentSelectedAlarmDataId;

            // 自已发出的消息，也要显示在相应的UI界面上
            var alarmMessageDTO = AlarmsProvider.createAGroupChatMsgAlarmForLocal(
              msgBody.ty,
              msgBody.m,
              currentChattingGe.g_name,
              gid
            );
            var chatMsgEntity = ChatMsgEntity.prepareSendedMessage(
              msgBody.m,
              0,
              null,
              msgType
            );
            // isconsole && console.log("发送消息存入缓存");
            // 将此条消息存入缓存并在UI上显示
            RBChatMainUI.processRecivedMessage(
              true,
              true,
              alarmMessageDTO,
              chatMsgEntity
            );


          }
        }
      );
    } else {
      //alert('暂未实现聊天类型：'+currentSelectedAlarmType+' 的聊天消息发送！');
      RBChatDialogHelper.showAlertDialog_INFO(
        "无法发送",
        "暂未实现聊天类型：" + currentSelectedAlarmType + " 的聊天消息发送！"
      );
    }
  };

  /**
   * 从本地JS缓存中加载聊天消息记录。
   *
   * @param alarmType 首页“消息”类型(见 AlarmMessageType )
   * @param dataId 数据的id
   */
  UIModule5.prototype.loadChatHistoryFromLocalCache = function (
    alarmMessageType,
    dataId
  ) {
    // isconsole && console.log(
    //   "查找缓存记录参数:alarmMessageType,dataId",
    //   alarmMessageType,
    //   dataId
    // );
    RBChatUtils.logToConsole(
      "【UI处理】正在从JS缓存中载入 alarmType=" +
      alarmMessageType +
      ", dataId=" +
      dataId +
      "的聊天记录。。。。"
    );

    // 先清空当前的聊天消息显示,弃用旧聊天列表
    // this.clearChatPane();

    var isGroupChatting = alarmMessageType == AlarmMessageType.groupChatMessage;

    //isconsole && console.info('?????????????????????????????????????????? isGroupChatting='+isGroupChatting+', alarmMessageType='+alarmMessageType)
    // 获取聊天记录
    var cachedHistory = isGroupChatting
      ? GroupChattingCache.getChatCache(dataId)
      : SingleChattingCache.getChatCache(dataId);

    // isconsole && console.log("查找到当前id的本地聊天记录,cachedHistory", cachedHistory);
    if (cachedHistory) {
      RBChatUtils.logToConsole(
        "【UI处理】已经取到" +
        (isGroupChatting ? "[群聊]" : "[单聊]") +
        dataId +
        "的JS缓存聊天记录，记录数：" +
        cachedHistory.length +
        "！"
      );

      //标准的for循环：遍历 Array[ChatMsgEntity对象] 数组
      this.insertChatItems(cachedHistory);
      //for(var i=0; i < cachedHistory.length; i++){
      //    insertChatItemWithP(cachedHistory[i]);
      //}
    } else {
      RBChatUtils.logToConsole(
        "【UI处理】很不幸，目前不存在" +
        (isGroupChatting ? "[群聊]" : "[单聊]") +
        dataId +
        "的JS缓存聊天记录！"
      );

      // 显示空数据ui
      this.setChatPaneEmpty();
    }
  };

  /**
   * 加载与某用户的一对一聊天（包括：好友聊天、陌生人聊天） 或 群聊历史记录。
   *
   * @param alarmMessageType 首页“消息”类型，见 AlarmMessageType
   * @param beyongDataId 数据id
   */
  UIModule5.prototype.loadChattingHistoryFromServer = function (
    alarmMessageType,
    beyongDataId
  ) {
    // isconsole && console.log(
    //   "查询服务端历史记录的参数-loadChattingHistoryFromServer",
    //   alarmMessageType,
    //   beyongDataId
    // );
    var that = this;

    // 要截入的是群聊消息
    var isGroupChatting =
      AlarmMessageType.groupChatMessage === alarmMessageType;
    var TAG = isGroupChatting ? "群聊" : "一对一";

    // FIXME: 【可优化内容】未来如果聊天记录需要分页的话，本方法中进对chatHistoryCurrentPagesMap做进一步定义和细化
    // if (this.chatHistoryCurrentPagesMap.contains(beyongDataId)) {
    //   RBChatUtils.logToConsole(
    //     "[前端-GET-【接口1008-26-8】" +
    //       TAG +
    //       "聊天记录获取接口请求前] - dataId=" +
    //       beyongDataId +
    //       "的历史聊天记录已加载过，本次无需再加载（否则重复）【NO】。"
    //   );
    //   return;
    // }

    // 要加载的聊天记录的开始时间
    var startTime = null;
    // 要加载的聊天记录的结束时间
    var endTime = null;
    var QUERY_DATE_PATTERN = "yyyy-MM-dd hh:mm:ss";

    // 【计算聊天记录的开始时间查询条件】：当前默认定义为加载15天内的聊天
    // 记录（见RBChatConfig.CHATTING_HISTORY_LOAD_TIME_INTERVAL常量定义）
    var dtForStart = new Date();
    dtForStart.setDate(
      dtForStart.getDate() - RBChatConfig.CHATTING_HISTORY_LOAD_TIME_INTERVAL
    );
    startTime = formatDate(dtForStart, QUERY_DATE_PATTERN);

    // 【计算聊天记录的结束时间查询条件】：如果当前缓存中已存在聊天消息数据，则取此时间作为加载的结束时间，
    // 这么做的原因，是防止当本地用户登陆后，已载离线聊天数据之后，首次点进聊天界面时，会重复加载历史，
    // 聊天记录的问题（因为之前加载的离线消息，早已进入了服务端的聊天记录中，本次如果不加这个查询截止
    // 时间，则数据当然就会被重复加载罗！）
    var firstChatMsgEntity = isGroupChatting
      ? GroupChattingCache.getChatCacheFirst(beyongDataId)
      : SingleChattingCache.getChatCacheFirst(beyongDataId); // 取出当天聊天缓存数据中的第一条消息对象
    if (firstChatMsgEntity) {
      var firstMsgTimestamp = firstChatMsgEntity.date; // 取出该条缓存消息的时间戳
      if (firstMsgTimestamp) {
        var dtForEnd = new Date();
        // 之所以将此时间主动减去1000毫秒，是因为服务端的SQL查询"BETWEEN AND"的右边界问题会导
        // 致该第一条消息还是会重，主动减1秒则下方formatDate(..)转时分秒格式后，就能保证不存在
        // 边界导致的查询重复（因为直接少了1秒啊）
        dtForEnd.setTime(firstMsgTimestamp - 1000);
        // endTime = formatDate(dtForEnd, QUERY_DATE_PATTERN); // 将时间戳转了字符串日期格式（便于提前服务端接口使用）
        endTime = null; // my去掉查询截止时间
      }
    }

    // 调用HTTP REST接口：“【1008-26-8】查询聊天消息记录”，接品返回值详细情况，详见接口文档或服务端代码。
    // 开始从服务端查询历史聊天记录并缓存到本地，同时尝试在ui上显示之
    // isconsole && console.log('  IMSDK.getLoginInfo().loginUserId',  IMSDK.getLoginInfo())
    // if(!beyongDataId){
    //   isconsole && console.log('订单号为空!')
    // return
    // }


    RBChatRestHelper.queryChattingHistoryFromServer(
      isGroupChatting,
      beyongDataId,
      IMSDK.getLoginInfo().loginUserId,
      beyongDataId,
      "1",
      startTime,
      endTime,
      // 数据读取成功后的回调
      function (returnValue) {
        // 服务端返回的是java 2维Vector<Vector>对象数组（相当于JS里的2维嵌套数组）
        var chattingHistoryList = JSON.parse(returnValue);
        console.log('11111111111-------------历史记录-chattingHistoryList', chattingHistoryList)
        // isconsole && console.log("要查找聊天记录的订单号", beyongDataId);
        // isconsole && console.log(
        //   "查找到服务端聊天记录参数",
        //   isGroupChatting,
        //   beyongDataId, //要查找记录的订单号
        //   IMSDK.getLoginInfo().loginUserId,
        //   beyongDataId,
        //   "1",
        //   startTime,
        //   endTime
        // );
        // isconsole && console.log("查找到服务端聊天记录", chattingHistoryList);
        // 如果返回数据大于0行,为空也是加载到vueX中,防止tab切换时聊天记录不切换,
        if (chattingHistoryList && chattingHistoryList.length > 0) {
          // 正常处理完成的情况下接口约定为本字段存放Vector<Vector>结果

          var chatHistoryDatas = [];

          //标准的for循环：遍历 Array[Array对象] 2维数组
          for (var i = 0; i < chattingHistoryList.length; i++) {
            // 遍历内层数组
            var row = chattingHistoryList[i];

            // 解析一条聊天记录中的每个字段
            // 注意：当srcUid=本地用户时，表示本条消息是“我”发出的，否则表示是收到的消息，这个逻辑一定别搞混了
            var srcUid = row[0],
              destUid = row[1],
              chat_type = row[2],
              msg_type = row[3],
              msgContent = row[4],
              msgTime2Timestamp = row[5],
              fingerPrint = row[6];

            // true表示此行数据是群聊息，否则是单聊的
            var returnIsGroupChatting =
              chat_type == ChatModeType.CHAT_TYPE_GROUP$CHAT;
            // true表示是“我”发出的消息，否则是“我”收到的消息（即对方发给“我”的）
            var isOutgoing = srcUid == IMSDK.getLoginInfo().loginUserId;
            // 消息发送者的uid
            var beyongUid = returnIsGroupChatting
              ? srcUid
              : isOutgoing
                ? destUid
                : srcUid;
            // 群组id（只在群聊消息时才有意义）
            var gid = returnIsGroupChatting ? destUid : null;

            //console.error('>>>>>> srcUid='+srcUid+', IMSDK.getLoginInfo().loginUserId='+IMSDK.getLoginInfo().loginUserId
            //    +", isOutgoing?"+isOutgoing+", beyongUid="+beyongUid);

            //## Bug FIX: 检查该fingerPrint的消息是否已存在于缓存中，如存在则不需要添加，否则就重
            //##            复了，此为解决209170914日开会指出的存在聊天消息首次从历史加载时会重复的问题
            // if (fingerPrint) {
            //   if (returnIsGroupChatting) {
            //     if (
            //       GroupChattingCache.containsFingerPrintInChatCache(
            //         gid,
            //         fingerPrint
            //       )
            //     ) {
            //       RBChatUtils.logToConsole(
            //         "[前端-GET-【接口1008-26-8】" +
            //           TAG +
            //           "群聊天记录获取接口返回值解析后] - 来自dataId=" +
            //           beyongDataId +
            //           "的fp=" +
            //           fingerPrint +
            //           "的消息已存在于缓存中，不需要重复添加，继续循环的下一轮【!!】！"
            //       );
            //       continue;
            //     }
            //   } else {
            //     if (
            //       SingleChattingCache.containsFingerPrintInChatCache(
            //         beyongUid,
            //         fingerPrint
            //       )
            //     ) {
            //       RBChatUtils.logToConsole(
            //         "[前端-GET-【接口1008-26-8】" +
            //           TAG +
            //           "单聊天记录获取接口返回值解析后] - 来自dataId=" +
            //           beyongDataId +
            //           "的fp=" +
            //           fingerPrint +
            //           "的消息已存在于缓存中，不需要重复添加，继续循环的下一轮【!!】！"
            //       );
            //       continue;
            //     }
            //   }
            // }
            //## Bug FIX END

            var chatMsgEntity = null;

            if (isOutgoing) {
              chatMsgEntity = ChatMsgEntity.prepareSendedMessage(
                msgContent,
                msgTime2Timestamp ? msgTime2Timestamp : 0,
                fingerPrint,
                msg_type
              );
            } else {
              chatMsgEntity = ChatMsgEntity.prepareRecievedMessage(
                beyongUid,
                beyongUid, // TODO: 显示昵称？（从好友列表？从首页“消息”的item上取？
                msgContent,
                msgTime2Timestamp ? msgTime2Timestamp : 0,
                msg_type
              );
            }

            // 放入数组
            chatHistoryDatas.push(chatMsgEntity);
          }
          // isconsole && console.log("chatHistoryDatas", chatHistoryDatas);
          // 聊天记录放入缓存中缓存起来并决定是否要在聊天内容面板中显示

          // 参数key进行排序
          var arr = [];
          chatHistoryDatas.forEach(ele => {
            arr.push(ele.date);
          });

          arr = arr.sort();

          // isconsole && console.log("arr", arr);

          // 创建新对象,排序后的key,依次添加,以及赋上对应的值
          var newmodel = []; //保存排序后的参数对象

          arr.forEach((ele, i) => {
            chatHistoryDatas.forEach((item, j) => {
              if (item.date == ele) {
                newmodel.push(item);
              }
            });
          });

          // isconsole && console.log('data----聊天记录',data)
          // 以保存的记录
          var curMsglist = window.$store.state.user.msgList;

          let isHas = false

          for (const key in curMsglist) {
            if (Number(key) == Number(beyongDataId)) {
              isHas = true;
              // curMsglist[key].push(chatMsgEntity);
            }
          }




          // var newArr = [];
          var newMsgList = {};
          newMsgList[beyongDataId] = newmodel;


          if (isHas) {
            curMsglist[beyongDataId].push(newMsgList);
          }
          else {
            curMsglist[beyongDataId] = [newMsgList];
          }


          // newArr.push(newMsgList);
          // window.$store.commit('user/saveMsgList',newArr)
          // window.$store.commit("user/saveMsgList", [...curMsglist, newMsgList]);
          window.$store.commit("user/saveMsgList", curMsglist);

          // window.$store.commit('user/saveMsgList',chatHistoryDatas)

          if (chatHistoryDatas.length > 0) {
            RBChatUtils.logToConsole(
              "[前端-GET-【接口1008-26-8】" +
              TAG +
              "聊天记录获取接口返回值解析后] - 获取的聊天记录条数为" +
              chatHistoryDatas.length +
              "，马上放入缓存并决定是否需要显示到聊天内容面板哦！",
              true
            );

            // var curMsgList = window.$store.state.user.msgList;
            // isconsole && console.log("curMsgList-vuex11", curMsgList);
            // var newOrderList = {
            //   ordderId: beyongDataId,
            //   list: chatHistoryDatas
            // };

            // // if (!curMsgList.beyongDataId) {
            //   curMsgList[beyongDataId] = newOrderList.list;
            // // }

            // isconsole && console.log("curMsgList-vuex", curMsgList);
            // isconsole && console.log("newOrderList-li", newOrderList);

            // window.$store.commit('user/saveMsgList',{ordderId:beyongDataId,list:chatHistoryDatas})

            // window.$store.commit('user/saveMsgList',{})
            // window.$store.commit("user/saveMsgList", curMsgList);

            // var newVuexMsgList = window.$store.state.user.msgList;

            // isconsole && console.log("newVuexMsgList", newVuexMsgList);

            if (isGroupChatting) {
              GroupChattingCache.putChatCaches(
                beyongDataId,
                chatHistoryDatas,
                true
              );
            } else {
              // 数据放入与该用户聊天的缓存里存起来（以备后续使用）
              SingleChattingCache.putChatCaches(
                beyongDataId,
                chatHistoryDatas,
                true
              );
            }

            // 如果获取的聊天记录对象正是属于当前正在聊天着的用户，则把
            // 聊天消息同时也显示到聊天内容面板中以便即时查看;
            if (
              RBChatMainUI.isCurrentSelectedAlarm(
                AlarmMessageType.tempChatMessage,
                beyongDataId
              ) ||
              RBChatMainUI.isCurrentSelectedAlarm(
                AlarmMessageType.reviceMessage,
                beyongDataId
              ) ||
              RBChatMainUI.isCurrentSelectedAlarm(
                AlarmMessageType.groupChatMessage,
                beyongDataId
              )
            ) {
              // 放到当前聊天内容的前面显示
              RBChatChattingContentPaneUI.insertChatItems(
                chatHistoryDatas,
                true
              );
              RBChatChattingContentPaneUI.scrollToBottom4IM();
            }
          } else {
            // log(
            //   "[前端-GET-【接口1008-26-8】" +
            //     TAG +
            //     "聊天记录获取接口返回值解析后] - 聊天记录条数为0，无更多聊天记录哦！",
            //   true
            // );
            var needSetChatPaneEmpty = false;
            if (isGroupChatting) {
              if (GroupChattingCache.getChatCacheLength(beyongDataId) === 0)
                needSetChatPaneEmpty = true;
            } else {
              if (SingleChattingCache.getChatCacheLength(beyongDataId) === 0)
                needSetChatPaneEmpty = true;
            }

            if (needSetChatPaneEmpty)
              // 显示空数据ui
              this.setChatPaneEmpty();
          }
        } else {
          RBChatUtils.logToConsole(
            "[前端-GET-【接口1008-26-8】" +
            TAG +
            "聊天记录获取接口返回值解析后] 聊天记录为空，" +
            "无需进入ui处理代码。(returnValue=" +
            returnValue +
            ")",
            true
          );
          var curMsglist = window.$store.state.user.msgList;

          var newMsgList = {};
          newMsgList[beyongDataId] = [];
          // isconsole && console.log("订单聊天记录为空newMsgList", newMsgList);
          // window.$store.commit('user/saveMsgList',newArr)

          window.$store.commit("user/saveMsgList", [...curMsglist, newMsgList]);
        }

        // 设置已读聊天记录的标识
        that.chatHistoryCurrentPagesMap.set(beyongDataId, "N/A");
      },
      // 数据加载失败后的回调
      function (errorThrownStr) {
        //alert('聊天历史记录数据读取出错，原因是：'+errorThrownStr);
        RBChatDialogHelper.showAlertDialog_WARN(
          "加载失败",
          TAG + "聊天历史记录数据加载出错，可能是网络故障，请稍后再试！"
        );
      }
    );
  };

  var thisModule = new UIModule5();
  thisModule.initEventProcess(); // 进行键盘事件等处理初始化！
  // thisModule.initShotcutWords(); // 进行快键回复功能的初始化！
  // thisModule.initEmoji(); // 进行表情功能的初始化！
  thisModule.initClearChatContents(); // 进行清空聊天界面功能的初始化！

  return thisModule; // 此种方式用于构造器的方式
})();

/**
 * IM界面右边详情显示区域的UI封装模块（是一个windows范围内的全局对象）。
 */
var RBChatRightDetailUI = (function () {
  // 构造器（相当于java里的构造方法）
  var UIModule6 = function (argument) { };

  // 选中首页“消息”的item时，在主UI的右边显示对应的详情查看tabs
  UIModule6.prototype.showTabsForSelectedAlarm = function (
    alarmMessageType,
    uid
  ) {
    this.clearTabs();
    this.clearDetailContent();
    this.clearBottom();

    var that = this;

    var navObj = $("#im-panel-header-righttabs");

    // 对应的是好友聊天消息、陌生人聊天消息时
    if (
      alarmMessageType == AlarmMessageType.tempChatMessage ||
      alarmMessageType == AlarmMessageType.reviceMessage
    ) {
      var isFriend = alarmMessageType == AlarmMessageType.reviceMessage;

      var baseInfoTabHTML =
        '<a id="im-panel-header-righttabs-singleuser-baseinfo" tabident="0">' +
        (isFriend ? "好友" : "对方") +
        "信息</a>";
      var photosTabHTML =
        '<a id="im-panel-header-righttabs-singleuser-photos" tabident="1">' +
        (isFriend ? "好友" : "对方") +
        "相册</a>";
      var voicesTabHTML =
        '<a id="im-panel-header-righttabs-singleuser-voices" tabident="2">语音介绍</a>';

      navObj.append(baseInfoTabHTML);
      navObj.append(photosTabHTML);
      navObj.append(voicesTabHTML);

      // 为本次添加的所有子tab对象增加点击切换事件（子tab就是nav下的所有<a>元素）
      var $allTabs = $("#im-panel-header-righttabs a");
      if ($allTabs) {
        // 循环为每一个tab添加点击事件
        for (var i = 0; i < $allTabs.length; i++) {
          var $tabCell = $($allTabs[i]);

          // 点击事件
          $tabCell.click(function () {
            /** 第一步：先设置tab的选中状态 */
            // 先其它其它tab的选中状态（jquery对象支持对一个数组的所有
            // 元素进行设置，所以最简单的办法就是给数据所有对象取消选中状态）
            $allTabs.removeClass("active");
            // 设置当前tab为选中状态（注意：this为JS原先DOM对象，而$(this)才
            // 是jQuery对象，因为这个点击事件是由JS自已的事件机制调用，跟jQuery
            // 无关，所以这个this就是原生DOM而非jQuery对象）
            $(this).addClass("active");

            // 取出各tab存放于tabident属性的标识值（用于区分当前点击的到底是什么tab嘛）
            var tabident = $(this).attr("tabident");

            //alert('tabindex='+tabindex);

            /** 第二步：再设置各tab对应列表UI的显示，以及选中tab后要额外做的事（即调用disSelect... 方法） */
            //    // 先简单的调用此id通配符方式来隐藏列表ui（这样方便，省的要一个一个判断哪个列表当前处
            //    // 于已显示状态并设置不隐藏，下面具体的tab判断代码会具体再设置要显示哪个列表ui）
            //$("div[id^=im-panel-userlist-wrap-]").hide();// 查出以此id为开头的所有对象

            // 如果点击的是“个人信息”tab
            if (tabident == 0) {
              // 注意：因取出的tabident是字符串，此处不能用===判断哦
              //$('#im-panel-userlist-wrap-alarms').show();
              that.didSelectSingleUserBaseInfoTab(uid);
            } else if (tabident == 1) {
              //$('#im-panel-userlist-wrap-roster').show();
              that.didSelectSingleUserPhotosTab(uid);
            } else if (tabident == 2) {
              //$('#im-panel-userlist-wrap-groups').show();
              that.didSelectSingleUserVoicesTab(uid);
            }
          });
        }

        // 默认显示第一个tab的内容
        // FIXME: 建议可按需停用以下代码，因次切换用户都会加载用户基本数据，在网络不好的情况会，会给人IM加载体验不好的坏印象
        //$('#im-panel-header-righttabs-singleuser-baseinfo').click();
      }
    }
    // 群聊天消息时
    else if (alarmMessageType == AlarmMessageType.groupChatMessage) {
      // 在UI上显示Tab
      var groupBaseInfoTabHTML =
        '<a id="im-panel-header-righttabs-group-baseinfo" tabident="0" class="active">群组信息</a>';
      navObj.append(groupBaseInfoTabHTML);

      // tab点击事件
      $("#im-panel-header-righttabs-group-baseinfo").click(function () {
        // 加载并显示群基本信息
        that.loadGroupBaseInfoFromServer(uid);
      });

      // 默认显示第一个tab的内容
      $("#im-panel-header-righttabs-group-baseinfo").click(); //this.showGroupBaseInfo(GroupsProvider.getGroupInfoByGid(uid));
    }

    // FIXME 提示： 如果还有其它类型，请在此处理tab的显示逻辑
  };

  /**
   * 当前已选中用户基本信息tab后，要做的事。
   *
   * @param uid
   */
  UIModule6.prototype.didSelectSingleUserBaseInfoTab = function (uid) {
    this.loadSingleUserBaseInfoFromServer(uid);
  };

  /**
   * 当前已选中用户个人相册tab后，要做的事。
   *
   * @param uid
   */
  UIModule6.prototype.didSelectSingleUserPhotosTab = function (uid) {
    this.loadSingerUserPhotosListFromServer(uid);
  };

  /**
   * 当前已选中用户语音介绍tab后，要做的事。
   *
   * @param uid
   */
  UIModule6.prototype.didSelectSingleUserVoicesTab = function (uid) {
    this.loadSingerUserVoicesListFromServer(uid);
  };

  /**
   * 显示用户（好友或陌生人）的个人基本信息。
   *
   * @param ree RosterElementEntity对象（对应字段详见：
   * http://docs.52im.net/extend/docs/api/rainbowchatserver4_pro/com/x52im/rainbowchat/http/logic/dto/RosterElementEntity.html）。
   *
   * @see RBChatDialogHelper.showUserInfo(ree)
   */
  UIModule6.prototype.showSingerUserBaseInfo = function (ree) {
    var uid = ree.user_uid;
    var nickname = ree.nickname;
    var whatsup = ree.whatsUp;
    var mail = ree.user_mail;
    var register_time = ree.register_time;
    var latest_login_time = ree.latest_login_time;
    var latest_login_ip = ree.latest_login_ip;
    var userDesc = ree.userDesc;

    var isMan = "1" == ree.user_sex;
    var isFriend = RosterProvider.isUserInRoster(uid);

    if (latest_login_time)
      latest_login_time = RBChatUtils.utcTimestampToString(latest_login_time);
    else latest_login_time = "从未登陆";

    if (!whatsup) whatsup = "此人超懒，什么都没留下...";

    if (!userDesc) userDesc = "没有更多说明...";

    var html =
      '<div class="chat-user-info-headinfo">' +
      '   <div class="avatar-wrapper">' +
      '       <img src="images/default_local_avatar.png">' +
      '       <a target="_blank" href="' +
      RBChatUtils.getUserAvatarDownloadURL(uid, true) +
      '">' +
      '           <img id="im-panel-main-rightdetail-content-user-avatar" src="' +
      RBChatUtils.getUserAvatarDownloadURL(uid, true) +
      '">' +
      "       </a>" +
      "   </div>" +
      '   <div class="info">' +
      '       <h4 id="im-panel-main-rightdetail-content-user-showname" title="' +
      nickname +
      '">' +
      nickname +
      "</h4>" +
      '       <span style=\'cursor: pointer\' id="im-panel-main-rightdetail-content-user-whatsup" title="[个性签名] ' +
      whatsup +
      '">' +
      whatsup +
      "</span>" +
      "   </div>" +
      '   <img id="im-panel-main-rightdetail-content-sexicon" class="sex" title="' +
      (isMan ? "性别：男" : "性别：女") +
      '" src="' +
      (isMan
        ? "images/sns_friend_list_form_item_male_img.png"
        : "images/sns_friend_list_form_item_female_img.png") +
      '">' +
      (isFriend
        ? ""
        : '<span id="im-panel-main-rightdetail-content-guestflag" class="guest_flag" title="陌生人">陌生人</span>') +
      '   <div class="clear" style="clear: both;"></div>' +
      "</div>" +
      "<dl>" +
      "   <dt>基本信息</dt>" +
      '   <dd><span class="label">ID号：</span><span class="content">' +
      uid +
      "</span></dd>" +
      '   <dd><span class="label">邮箱：</span><span class="content">' +
      mail +
      "</span></dd>" +
      '   <dd><span class="label">注册时间：</span><span class="content">' +
      register_time +
      "</span></dd>" +
      '   <dd><span class="label">最近登陆：</span><span class="content">' +
      latest_login_time +
      "</span></dd>" +
      '   <dd><span class="label">最近 IP：</span><span class="content">' +
      latest_login_ip +
      "</span></dd>" +
      "</dl>" +
      "<dl>" +
      "   <dt>其它说明</dt>" +
      '   <dd><span class="content">' +
      userDesc +
      "</span></dd>" +
      "</dl>" +
      '<dl class="kf5-chat-tag">' +
      '   <dd class="add-tag">' +
      (isFriend
        ? '<a class="btn btn-sm btn-red red btn-hollow" id="im-panel-main-rightdetail-content-delfriend-btn">删除好友</a>'
        : '<a class="btn btn-sm btn-blue blue btn-hollow" id="im-panel-main-rightdetail-content-addfriend-btn">加为好友</a>') +
      "</dd>" +
      "</dl>";
    var $parent = $("#im-panel-main-rightdetail-content");
    $parent.append(html);

    // 增加按钮事件处理
    if (isFriend) {
      // 删除好友的事件处理
      $("#im-panel-main-rightdetail-content-delfriend-btn").click(function () {
        RBChatRosterUI.deleteWithConfirm(uid, nickname);
      });
    } else {
      // 添加好友的事件处理
      $("#im-panel-main-rightdetail-content-addfriend-btn").click(function () {
        RBChatDialogHelper.showSendAddFriendReqForm(uid, nickname);
      });
    }

    // 在对话框架中单独显示完整的个性签名内容
    $("#im-panel-main-rightdetail-content-user-whatsup").click(function () {
      RBChatDialogHelper.showAlertDialog_INFO("个性签名", whatsup);
    });
  };

  /**
   * 显示用户的个人相册列表。
   *
   * @param originalDataRows 数据单元中的字段定义，请见“【接口1008-10-9】”的接口文档说明
   */
  UIModule6.prototype.showSingerUserPhotosList = function (originalDataRows) {
    var $parent = $("#im-panel-main-rightdetail-content");

    var $list = $('<ul class="chat-user-photos-gallery"></ul>');

    if (originalDataRows && originalDataRows.length > 0) {
      // 循环解析每一行数据（数据单元中的字段定义，请见“【接口1008-10-9】”的接口文档说明）
      for (var i = 0; i < originalDataRows.length; i++) {
        var row = originalDataRows[i];

        var j = 0;
        var resource_id = row[j++];
        var res_file_name = row[j++];
        var res_human_size = row[j++];
        var res_size = row[j++];
        var view_count = row[j++];
        var create_time = row[j++];

        var imgHttpURL = RBChatUtils.getPhotoDownloadURL(res_file_name);
        var imgThunmbHttpURL = RBChatUtils.getPhotoDownloadURL(
          "th_" + res_file_name
        );

        var htmlOfItem =
          "<li>" +
          '   <div class="pic">' +
          '       <a href="' +
          imgHttpURL +
          '" target="_blank">' +
          '           <img src="' +
          imgThunmbHttpURL +
          '">' +
          "       </a>" +
          "   </div>" +
          '   <div class="title">' +
          '       <div class="title-content">' +
          '           <img src="images/main_more_profile_photo_view_icon.png">' +
          "           <span>" +
          view_count +
          "</span>" +
          '           <span class="size">' +
          res_human_size +
          "</span>" +
          "       </div>" +
          "   </div>" +
          "</li>";

        $list.append(htmlOfItem);
      }

      $parent.append($list);
    } else {
      // 空数据UI提示
      this.setDetailContentEmpty("还未上传过照片", "icon-assignment-ind");
    }
  };

  /**
   * 刷新群组基本信息的UI显示。
   * 说明：本方法，主要用于在群组基本信息的UI已经显示的情况下，群组信息数据已经发生了变化时，重新刷新UI的显示时使用。
   *
   * @param gid 要更新的群组id
   * @param ge 新的群组信息数据，本参数可为空，当为空时将自动取缓存中的群组信息来显示
   */
  UIModule6.prototype.refreshGroupBaseInfo = function (gid, ge) {
    this.clearDetailContent();
    this.clearBottom();
    this.showGroupBaseInfo(ge ? ge : GroupsProvider.getGroupInfoByGid(gid));
  };

  /**
   * 刷新群组头像的显示（此种情况主要用于：群成员变动时，群头像可能已经在服务端重新生成，刷新的目的是为了及时同步显示之）。
   *
   * @param gid
   */
  UIModule6.prototype.refreshGroupAvatarShow = function (gid) {
    var $avatar = $("#im-panel-main-rightdetail-content-group-avatar-" + gid);
    if ($avatar) {
      $avatar.attr("src", RBChatUtils.getGroupAvatarDownloadURL(gid, true));
    }
  };

  /**
   * 显示群组基本信息。
   *
   * @param ge GroupEntity对象（详见：
   * http://docs.52im.net/extend/docs/api/rainbowchatserver4_pro/com/x52im/rainbowchat/http/logic/dto/GroupEntity.html）
   */
  UIModule6.prototype.showGroupBaseInfo = function (ge) {
    var that = this;

    var gid = ge.g_id;
    var gname = ge.g_name;
    var g_owner_user_uid = ge.g_owner_user_uid;
    var ownerName = ge.g_owner_name;
    var nickNameInGroup = GroupsProvider.getMyNickNameInGroup(
      ge.nickname_ingroup
    );
    var g_notice = ge.g_notice;
    var g_member_count = ge.g_member_count;
    var create_user_name = ge.create_user_name;
    var create_time = ge.create_time;

    var localUserIsGroupOwner = GroupsProvider.isGroupOwner(g_owner_user_uid);
    var noticeIsEmpty = RBChatUtils.isStringEmpty(g_notice);

    // 本地用户信息对象
    var localUserInfo = LocalUserInfo.getObj();

    /** 显示基本信息内容 */
    var html =
      "<div class='chat-user-info-headinfo'>" +
      "	<div class='avatar-wrapper'>" +
      "		<img src='images/groupchat_groups_icon_default.png'>" +
      "		<img id='im-panel-main-rightdetail-content-group-avatar-" +
      gid +
      "' src='" +
      RBChatUtils.getGroupAvatarDownloadURL(gid, false) +
      "'>" +
      "	</div>" +
      "	<div class='info'>" +
      "		<h4 id='im-panel-main-rightdetail-content-group-showname' title='" +
      gname +
      "'>" +
      gname +
      "</h4>" +
      "		<span class='gray'>群ID: " +
      gid +
      "</span>" +
      "	</div>" +
      (localUserIsGroupOwner
        ? "	<a>" +
        "		<i id='im-panel-main-rightdetail-content-editgname-btn' class='icon-edit edit_gname'></i>" +
        "	</a>"
        : "") +
      "	<div class='clear' style='clear: both;'></div>" +
      "</div>" +
      "<dl>" +
      "	<dt>基本信息</dt>" +
      "	<dd><span class='label'>当前群主：</span><span class='content'><a style='color: #0096C4' id='im-panel-main-rightdetail-content-viewowner4group-btn'>" +
      ownerName +
      "</a></span>" +
      (localUserIsGroupOwner
        ? "<span class='flag' title='我是此群的群主！'>我</span>"
        : "") +
      "</dd>" +
      "	<dd><span class='label'>群内昵称：</span><span class='content'><a id='im-panel-main-rightdetail-content-editnick4group-link'>" +
      nickNameInGroup +
      "</a><i id='im-panel-main-rightdetail-content-editnick4group-btn' class='icon-edit'></i></span></dd>" +
      "	<dd><span class='label'>群创建者：</span><span class='content'>" +
      create_user_name +
      "</span></dd>" +
      "	<dd><span class='label'>建群时间：</span><span class='content'>" +
      create_time +
      "</span></dd>" +
      "</dl>" +
      "<dl>" +
      "	<dt>本群公告</dt>" +
      "	<dd><span class='content'><a " +
      (noticeIsEmpty ? "" : "style='color: #0096C4;'") +
      "id='im-panel-main-rightdetail-content-viewnotice-btn'>" +
      (noticeIsEmpty ? "还没有设置公告，群主可点击进行设置!" : g_notice) +
      "</a>" +
      (localUserIsGroupOwner
        ? "<i id='im-panel-main-rightdetail-content-editnotice-btn' class='icon-edit'></i>"
        : "") +
      "</span></dd>" +
      "</dl>" +
      "<dl class='kf5-chat-tag'>" +
      "	<dt>群员信息</dt>" +
      "	<dd class='add-tag' style='margin-top: 5px;'>" +
      "		<a class='btn btn-sm btn-blue blue btn-hollow' id='im-panel-main-rightdetail-bottom-viewmembers4group-btn'>" +
      (localUserIsGroupOwner ? "管理群员" : "查看群员") +
      "<span id='im-panel-main-rightdetail-bottom-memberscount4group'>(" +
      g_member_count +
      "人)</span></a>" +
      "		<a class='btn btn-sm btn-blue blue btn-hollow' id='im-panel-main-rightdetail-bottom-invitemember4group-btn' style='margin-left: 10px;'>邀请入群</a>" +
      "	</dd>" +
      "</dl>";
    var $parent = $("#im-panel-main-rightdetail-content");
    $parent.append(html);

    /** 显示底部操作按钮 */
    var bottomHtml = localUserIsGroupOwner
      ? "<p><a id='im-panel-main-rightdetail-bottom-transfer4group-btn' class='link transfer_group'>转让本群</a><span class='pipe'>/</span><a id='im-panel-main-rightdetail-bottom-dismiss4group-btn' class='link_red'>解散本群</a></p>"
      : "<p><a id='im-panel-main-rightdetail-bottom-quit4group-btn' class='link_red'>退出本群</a></p>";
    this.setBottom(bottomHtml);

    /** 查看/管理群成员的按钮事件处理 */
    $("#im-panel-main-rightdetail-bottom-viewmembers4group-btn").click(
      function () {
        RBChatDialogHelper.showViewOrMgrGroupMemberDialog(
          gid,
          localUserIsGroupOwner
        );
      }
    );
    /** 邀请入群的按钮事件处理 */
    $("#im-panel-main-rightdetail-bottom-invitemember4group-btn").click(
      function () {
        RBChatDialogHelper.showInviteGroupMemberDialog(
          gid,
          localUserIsGroupOwner
        );
      }
    );

    /** 其它按钮事件（本地用户就是此群的群主） */
    if (localUserIsGroupOwner) {
      // 群主转让的按钮事件处理
      $("#im-panel-main-rightdetail-bottom-transfer4group-btn").click(
        function () {
          RBChatDialogHelper.showTrasferGroupDialog(gid, localUserIsGroupOwner);
        }
      );

      // 解散群组功能的按钮事件处理
      $("#im-panel-main-rightdetail-bottom-dismiss4group-btn").click(
        function () {
          that.doDismissGroupToServer(
            gid,
            nickNameInGroup,
            localUserIsGroupOwner,
            localUserInfo
          );
        }
      );

      // 修改群名称功能的按钮事件处理
      $("#im-panel-main-rightdetail-content-editgname-btn").click(function () {
        RBChatDialogHelper.showGroupNameEdit(ge);
      });
    } else {
      /** 其它按钮事件（本地用户不是此群的群主） */
      // 退出群聊功能的按钮事件处理
      $("#im-panel-main-rightdetail-bottom-quit4group-btn").click(function () {
        that.doQuitGroupToServer(gid, localUserIsGroupOwner, localUserInfo);
      });
    }

    /** 修改"我"的群内昵称功能的按钮事件处理 */
    var clickEditGrupInnerNickname = function (event) {
      RBChatDialogHelper.showGroupInnerNicknameEdit(ge);
    };
    $("#im-panel-main-rightdetail-content-editnick4group-link").click(
      clickEditGrupInnerNickname
    );
    $("#im-panel-main-rightdetail-content-editnick4group-btn").click(
      clickEditGrupInnerNickname
    );

    /** 查看或编辑群公告的按钮事件处理 */
    var clickViewOrEditNotice = function (event) {
      RBChatDialogHelper.showGroupNoticeEdit(ge);
    };
    $("#im-panel-main-rightdetail-content-viewnotice-btn").click(
      clickViewOrEditNotice
    );
    $("#im-panel-main-rightdetail-content-editnotice-btn").click(
      clickViewOrEditNotice
    );

    /** 查看群主个人信息的按钮事件处理 */
    $("#im-panel-main-rightdetail-content-viewowner4group-btn").click(function (
      event
    ) {
      RBChatDialogHelper.showUserInfoFromServer(
        false,
        null,
        g_owner_user_uid,
        null
      );
    });
  };

  ///**
  // * 更新群组成员数量的UI显示。
  // *
  // * @param deltaCount 变化的数量（正数表示加群员数，负数表示减群员数）
  // */
  //UIModule6.prototype.updateGroupMembersCountShow = function(gid, deltaCount){
  //    var uiObj = $("#im-panel-main-rightdetail-bottom-memberscount4group");
  //    var ge = GroupsProvider.getGroupInfoByGid(gid);
  //
  //    if(uiObj && ge) {
  //
  //        // 该群删除成员前的总成员数
  //        var currentMemberCount = 1;
  //        var currentMemberCountStr = ge.g_member_count;
  //        if (currentMemberCountStr) {
  //            currentMemberCount = parseInt(currentMemberCountStr);
  //        }
  //        if (currentMemberCount < 1)
  //            currentMemberCount = 1;
  //
  //        // 新的总数
  //        var newCount = currentMemberCount + parseInt(deltaCount);
  //        // 更新ui显示
  //        uiObj.text("("+newCount+"人)");
  //    }
  //};

  /**
   * 显示用户的个人语音留言列表。
   *
   * @param originalDataRows 数据单元中的字段定义，请见“【接口1008-10-9】”的接口文档说明
   */
  UIModule6.prototype.showSingerUserVoicesList = function (originalDataRows) {
    var $parent = $("#im-panel-main-rightdetail-content");

    if (originalDataRows && originalDataRows.length > 0) {
      // 循环解析每一行数据（数据单元中的字段定义，请见“【接口1008-10-9】”的接口文档说明）
      for (var i = 0; i < originalDataRows.length; i++) {
        var row = originalDataRows[i];

        var j = 0;
        var resource_id = row[j++];
        var res_file_name = row[j++];
        var res_human_size = row[j++];
        var res_size = row[j++];
        var view_count = row[j++];
        var create_time = row[j++];

        var fileHttpURL = RBChatUtils.getPVoiceDownloadURL(res_file_name);

        var htmlOfItem =
          '<audio src="' +
          fileHttpURL +
          '" preload="metadata" controls="controls"></audio>';

        $parent.append(htmlOfItem);
      }
    } else {
      // 空数据UI提示
      this.setDetailContentEmpty("还未上传语音介绍", "icon-perm-camera-m");
    }
  };

  /**
   * 清空所有tabs。
   */
  UIModule6.prototype.clearTabs = function () {
    $("#im-panel-header-righttabs").empty();
  };

  /**
   * 清空内容区（中间）.
   */
  UIModule6.prototype.clearDetailContent = function () {
    $("#im-panel-main-rightdetail-content").empty();
  };

  /**
   * 设置内容区的内容为空UI（主要用于没有数据时，显示友好提示，提升体验）。
   */
  UIModule6.prototype.setDetailContentEmpty = function (hintText, icon) {
    var emptyHTML =
      "<div id='im-panel-main-chatcontentpane-empty' class='kchat-talk-list-empty'>" +
      "	<i class='" +
      icon +
      "' style='font-size: 70px;'></i>" +
      "	<p>" +
      hintText +
      "</p>" +
      "</div>";
    this.clearDetailContent();
    $("#im-panel-main-rightdetail-content").append(emptyHTML);
  };

  /**
   * 设置底部内容的显示。
   *
   * @param bottomContentHtml
   */
  UIModule6.prototype.setBottom = function (bottomContentHtml) {
    this.clearBottom();
    $("#im-panel-main-rightdetail-bottom").append(bottomContentHtml);
  };

  /**
   * 清空底部区.
   */
  UIModule6.prototype.clearBottom = function () {
    $("#im-panel-main-rightdetail-bottom").empty();
  };

  /**
   * 从服务端载入指定群组的基本信息，并显示在界面右边的详情显示区域里。
   *
   * @param uid
   */
  UIModule6.prototype.loadGroupBaseInfoFromServer = function (gid) {
    var that = this;

    // 先清空UI显示
    this.clearDetailContent();
    this.clearBottom();

    var myUserId = LocalUserInfo.getUid();

    // 调用HTTP REST接口：“【接口1016-25-8】查询群基本信息”，接口返回值详细情况，详见接口文档或服务端代码。
    // 开始从服务端查询指定gid的群组基本信息，同时尝试在ui上显示之
    RBChatRestHelper.submitGetGroupInfoToServer(
      gid,
      myUserId,
      // 数据读取成功后的回调
      function (returnValue) {
        var needAlert = true;

        // 服务端返回的是java对象GroupEntity的JSON文本
        var groupInfo = JSON.parse(returnValue);

        if (groupInfo) {
          // 在查到的信息里看看我是否还要此群中
          var imIsInThisGroup = groupInfo.imIsInGroup == "1" ? true : false;
          // 我已不在此群里了
          if (!imIsInThisGroup) {
            RBChatUtils.logToConsole_WARN(
              "【查询群信息】gid=" +
              gid +
              ", myUserId=" +
              myUserId +
              " 【结果：NO-我已不在此群内！】(尝试清除群列表缓存中的记录）"
            );
            // 尝试更新一下本地群列表（这可能是网络延迟或网络不好的时候，没有加载到最新的群列表，正好此时更新一下）
            GroupsProvider.removeByGid(gid);
          }
          // 我在此群里
          else {
            RBChatUtils.logToConsole_INFO(
              "【查询群信息】gid=" +
              gid +
              ", myUserId=" +
              myUserId +
              " 【结果：YES-我在此群内】(尝试更新群列表缓存中的信息为最新）"
            );

            needAlert = false;

            // 将取到的最新群信息先更新到本地群信息缓存中
            GroupsProvider.updateGroup(groupInfo);

            // 在UI上显示查询到的群信息
            that.showGroupBaseInfo(groupInfo);

            // 尝试更新首页“消息”上显示的群名称（尽最大可能保证在网络不佳等情况下，导致群名称不是最新的情况时，能及时被纠正）
            RBChatAlarmsUI.updateGroupName(gid, groupInfo.g_name);
            // 更新群列表中的群名称显示（尽最大可能保证在网络不佳等情况下，导致群名称不是最新的情况时，能及时被纠正）
            RBChatGroupsUI.updateGroupName(gid, groupInfo.g_name);
            // 更新群列表中的群主标识显示（尽最大可能保证在网络不佳等情况下，导致群名称不是最新的情况时，能及时被纠正）
            RBChatGroupsUI.updateGroupOwnerFlagShow(
              gid,
              GroupsProvider.isGroupOwner(groupInfo.g_owner_user_uid)
            );
          }
        } else {
          RBChatUtils.logToConsole_WARN(
            "[前端-GET-【接口1016-25-8】查询群基本信息接口返回值解析后] 数据为空，" +
            "无需进入ui处理代码。(returnValue=" +
            returnValue +
            ")",
            true
          );
        }

        if (needAlert) {
          // 该群不存在
          RBChatDialogHelper.showAlertDialog_WARN(
            "加载失败",
            "没有查到该群信息，该群已解散或您已不在群内！"
          );
        }
      },
      // 数据读取失败后的回调
      function (errorThrownStr) {
        RBChatDialogHelper.showAlertDialog_WARN(
          "加载失败",
          "群" + gid + "的基本信息数据读取出错，可能是网络故障，请稍后再试！"
        );
      }
    );
  };

  /**
   * 从服务端载入指定人员的基本信息，并显示在界面右边的详情显示区域里。
   *
   * @param uid
   */
  UIModule6.prototype.loadSingleUserBaseInfoFromServer = function (uid) {
    var that = this;

    // 先清空UI显示
    this.clearDetailContent();

    // 调用HTTP REST接口：“【接口1008-3-8】获取用户/好友的个人信息”，接口返回值详细情况，详见接口文档或服务端代码。
    // 开始从服务端查询指定uid的用户基本信息，同时尝试在ui上显示之
    RBChatRestHelper.submitGetUserInfoToServer(
      false,
      null,
      uid,
      // 数据读取成功后的回调
      function (returnValue) {
        // 服务端返回的是java对象RosterElementEntity的JSON文本
        var ree = JSON.parse(returnValue);

        if (ree) {
          that.showSingerUserBaseInfo(ree);
        } else {
          RBChatUtils.logToConsole(
            "[前端-GET-【接口1008-3-8】用户/好友的个人信息获取接口返回值解析后] 数据为空，" +
            "无需进入ui处理代码。(returnValue=" +
            returnValue +
            ")",
            true
          );
        }
      },
      // 数据读取失败后的回调
      function (errorThrownStr) {
        //alert('用户'+uid+'的基本信息数据读取出错，原因是：'+errorThrownStr);
        RBChatDialogHelper.showAlertDialog_WARN(
          "加载失败",
          "用户" + uid + "的基本信息数据读取出错，可能是网络故障，请稍后再试！"
        );
      },
      true,
      null
    );
  };

  /**
   * 从服务端载入指定人员的个人相册列表，并显示在界面右边的详情显示区域里。
   *
   * @param uid
   */
  UIModule6.prototype.loadSingerUserPhotosListFromServer = function (uid) {
    var that = this;

    // 先清空UI显示
    this.clearDetailContent();

    // 调用HTTP REST接口：“【接口1008-3-8】获取用户/好友的个人信息”，接口返回值详细情况，详见接口文档或服务端代码。
    // 开始从服务端查询指定uid的用户基本信息，同时尝试在ui上显示之
    RBChatRestHelper.queryPhotosOrVoicesListFromServer(
      uid,
      0,
      // 数据读取成功后的回调
      function (returnValue) {
        // 服务端返回的是java对象Vector<Vector>表示的2维数组的JSON文本
        var vecs = JSON.parse(returnValue);

        if (vecs) {
          that.showSingerUserPhotosList(vecs);
        } else {
          RBChatUtils.logToConsole(
            "[前端-GET-【接口1008-10-9】用户个人相册列表获取接口返回值解析后] 数据为空，" +
            "无需进入ui处理代码。(returnValue=" +
            returnValue +
            ")",
            true
          );
        }
      },
      // 数据读取失败后的回调
      function (errorThrownStr) {
        //alert('用户'+uid+'的个人相册列表数据读取出错，原因是：'+errorThrownStr);
        RBChatDialogHelper.showAlertDialog_WARN(
          "加载失败",
          "用户" +
          uid +
          "的个人相册列表数据读取出错，可能是网络故障，请稍后再试！"
        );
      }
    );
  };

  /**
   * 从服务端载入指定人员的个人语音留言列表，并显示在界面右边的详情显示区域里。
   *
   * @param uid
   */
  UIModule6.prototype.loadSingerUserVoicesListFromServer = function (uid) {
    var that = this;

    // 先清空UI显示
    this.clearDetailContent();

    // 调用HTTP REST接口：“【接口1008-3-8】获取用户/好友的个人信息”，接口返回值详细情况，详见接口文档或服务端代码。
    // 开始从服务端查询指定uid的用户基本信息，同时尝试在ui上显示之
    RBChatRestHelper.queryPhotosOrVoicesListFromServer(
      uid,
      1,
      // 数据读取成功后的回调
      function (returnValue) {
        // 服务端返回的是java对象Vector<Vector>表示的2维数组的JSON文本
        var vecs = JSON.parse(returnValue);

        if (vecs) {
          that.showSingerUserVoicesList(vecs);
        } else {
          RBChatUtils.logToConsole(
            "[前端-GET-【接口1008-10-9】用户个人语音介绍列表获取接口返回值解析后] 数据为空，" +
            "无需进入ui处理代码。(returnValue=" +
            returnValue +
            ")",
            true
          );
        }
      },
      // 数据读取失败后的回调
      function (errorThrownStr) {
        //alert('用户'+uid+'个人语音介绍列表数据读取出错，原因是：'+errorThrownStr);
        RBChatDialogHelper.showAlertDialog_WARN(
          "加载失败",
          "用户" +
          uid +
          "个人语音介绍列表数据读取出错，可能是网络故障，请稍后再试！"
        );
      }
    );
  };

  /**
   * 向服务端提交解散群组的完整处理逻辑。
   *
   * @param gid
   * @param nickNameInGroup
   * @param localUserIsGroupOwner
   * @param localUserInfo
   */
  UIModule6.prototype.doDismissGroupToServer = function (
    gid,
    nickNameInGroup,
    localUserIsGroupOwner,
    localUserInfo
  ) {
    if (!localUserIsGroupOwner) {
      RBChatDialogHelper.showAlertDialog_INFO(
        "友情提示",
        "只有群主才能解散群!"
      );
      return;
    }

    // 对话框id，为了防止全局取id对象发生冲突，建议必须使用
    var dialogId = RBChatDialogHelper.nextDialogId();
    // 点击对话框确认按钮要执行的回调函数
    var fn_submitCallback = function () {
      // 先关闭确认对话框的显示
      RBChatDialogHelper.closeDialog(dialogId);

      // 调用HTTP REST接口：“【接口1016-24-26】解散群（仅开放给群主）”，具体参数和返回值，详见接口文档或服务端代码。
      RBChatRestHelper.submitDismissGroupToServer(
        localUserInfo.user_uid,
        nickNameInGroup,
        gid,
        // 成功后的回调
        function (returnValue) {
          if (returnValue) {
            // 返回值为1 表示解散成功，否则失败（详见http rest 手册中的“【接口1016-24-26】”的返回值说明）
            if ("1" == returnValue) {
              // 先关闭当前确认对话框
              RBChatDialogHelper.closeDialog(dialogId);
              // toast提示
              RBChatToastHelper.showToast_OK("解散成功", null);

              // 从缓存中清除此群信息
              GroupsProvider.removeByGid(gid);
              // 从缓存中删除此群聊天记录
              GroupChattingCache.removeChatCache(gid);

              // 从群组列表ui上清除此群显示
              RBChatGroupsUI.deleteItem(gid);
              // 从首页“消息”上清除此群组有关的所有UI信息（包括清除与此聊有关的聊天界面等信息）
              RBChatAlarmsUI.deleteItem(AlarmMessageType.groupChatMessage, gid);
            } else if ("2" == returnValue) {
              RBChatDialogHelper.showAlertDialog_WARN(
                "失败提示",
                "您已不是群主，本次解散群失败！"
              );
            }
          } else {
            RBChatUtils.logToConsole_WARN(
              "[submitDismissGroupToServer] 解散群组请求完成，但服务端返回值是空！(" +
              returnValue +
              ")"
            );
          }
        },
        // 失败后的回调
        function (errorThrownStr) {
          RBChatDialogHelper.showAlertDialog_ERROR(
            "解散失败",
            "群组解散失败，可能是网络故障，请稍后再试！"
          );
        }
      );
    };

    // 显示确认对话框
    RBChatDialogHelper.showConfrimDialog(
      "确认提示",
      "确定解散",
      "一旦解散群，所有与此群有关的记录都会被删除，确认解散吗？",
      dialogId,
      fn_submitCallback
    );
  };

  /**
   * 向服务端提交退出群聊的完整处理逻辑。
   *
   * @param gid
   * @param localUserIsGroupOwner
   * @param localUserInfo
   */
  UIModule6.prototype.doQuitGroupToServer = function (
    gid,
    localUserIsGroupOwner,
    localUserInfo
  ) {
    if (localUserIsGroupOwner) {
      RBChatDialogHelper.showAlertDialog_INFO(
        "友情提示",
        '您是本群群主，请使用"解散本群"功能!'
      );
      return;
    }

    // 对话框id，为了防止全局取id对象发生冲突，建议必须使用
    var dialogId = RBChatDialogHelper.nextDialogId();
    // 点击对话框中确认按钮要执行的回调函数
    var fn_submitCallback = function () {
      // 先关闭确认对话框的显示
      RBChatDialogHelper.closeDialog(dialogId);

      // 要提交的数据参见接口文档（退群接口重用的就是删除群成员接口）
      var d = new Array();
      var row = new Array();
      row.push(gid);
      row.push(localUserInfo.user_uid);
      row.push(localUserInfo.nickname);
      d.push(row);

      // 调用HTTP REST接口：“【接口1016-24-23】退群”，具体参数和返回值，详见接口文档或服务端代码。
      RBChatRestHelper.submitDeleteOrQuitGroupToServer(
        localUserInfo.user_uid,
        localUserInfo.nickname,
        gid,
        d,
        // 成功后的回调
        function (returnValue) {
          if (returnValue) {
            // 退群成功
            if ("1" == returnValue) {
              // 先关闭当前确认对话框
              RBChatDialogHelper.closeDialog(dialogId);
              // toast提示
              RBChatToastHelper.showToast_OK("退群成功", null);

              // 从缓存中清除此群信息
              GroupsProvider.removeByGid(gid);
              // 从缓存中删除此群聊天记录
              GroupChattingCache.removeChatCache(gid);

              // 从群组列表ui上清除此群显示
              RBChatGroupsUI.deleteItem(gid);
              // 从首页“消息”上清除此群组有关的所有UI信息（包括清除与此聊有关的聊天界面等信息）
              RBChatAlarmsUI.deleteItem(AlarmMessageType.groupChatMessage, gid);
            }
            // 退群失败
            else {
              RBChatDialogHelper.showAlertDialog_WARN(
                "退群失败",
                "退出此群失败了，请稍后再试！"
              );
            }
          } else {
            RBChatUtils.logToConsole_WARN(
              "[submitDeleteOrQuitGroupToServer] 退群请求完成，但服务端返回值是空！(" +
              returnValue +
              ")"
            );
          }
        },
        // 失败后的回调
        function (errorThrownStr) {
          RBChatDialogHelper.showAlertDialog_WARN(
            "退群失败",
            "退出此群失败了，可能是网络故障，请稍后再试！"
          );
        }
      );
    };

    // 显示确认对话框
    RBChatDialogHelper.showConfrimDialog(
      "确认提示",
      "确定退群",
      "一旦退群，与此群有关的记录都会被删除，确认退群吗？",
      dialogId,
      fn_submitCallback
    );
  };

  return new UIModule6();
})();

/**
 * 弹出对话框的UI封装辅助类。
 */
var RBChatDialogHelper = (function () {
  // 构造器（相当于java里的构造方法）
  var UIModule7 = function (argument) { };

  UIModule7.prototype.nextDialogId = function () {
    var dialogId = window.dialogId;
    if (!dialogId) dialogId = 0;
    dialogId += 1;
    window.dialogId = dialogId;

    return dialogId;
  };

  /**
   * 关闭指定id的对话框。
   *
   * @param dialogId
   */
  UIModule7.prototype.closeDialog = function (dialogId) {
    $("#dialog-" + dialogId).remove();
  };

  /**
   * 设置指定id的对话框body内容。
   *
   * @param dialogId
   * @param newBodyHTML 本参数为空表示清除原body内容，否则表示替换为新内容
   */
  UIModule7.prototype.setDialogBody = function (dialogId, newBodyHTML) {
    var bodyOBJ = $("#dialog-body-" + dialogId);
    if (newBodyHTML) {
      bodyOBJ.empty();
      bodyOBJ.append(newBodyHTML);
    }
    // 如果newBodyHTML为空，即表示只是清空原body内容而已
    else {
      bodyOBJ.empty();
    }
  };

  /**
   * 一个显示模态对话框的通用方法。
   *
   *
   * @param title 对话框标题
   * @param cancelButtonText 取消按钮上的文字
   * @param okButtonText 确认按钮上的文字
   * @param bodyHTML 对话中要显示的html内容
   * @param dialogId 对话框id，为了防止全局取id对象发生冲突，建议必须使用，请调用 RBChatDialogHelper.nextDialogId() 获取之
   * @param fn_cancelCallback  非必须参数，取消按钮点击后的事件处理回调函数
   * @param fn_submitCallback 非必须参数，确定按钮点击后的事件处理回调函数
   * @param isShowFooter true表示显示底部的“确认”、“取消”按钮那整个div，否则不显示
   * @param lightboxStyleExtra 非必须参数，dialog可视窗口的额外样式
   * @param bodyStyleExtra 非必须参业务，对话框内容的额外样式
   * @param notShowCancelButton true表示不显示“取消”按钮，否则显示之
   * @param notShowOkButton  true表示不显示“确认”按钮，否则显示之
   */
  UIModule7.prototype.showDialog = function (
    title,
    cancelButtonText,
    okButtonText,
    bodyHTML,
    dialogId,
    fn_cancelCallback,
    fn_submitCallback,
    isShowFooter,
    lightboxStyleExtra,
    bodyStyleExtra,
    notShowCancelButton,
    notShowOkButton
  ) {
    var that = this;

    var html =
      "<div id='dialog-" +
      dialogId +
      "' style='position: fixed; z-index: 12;'>" +
      "    <div class='mask show'>" +
      "        <div class='mask-inner'>" +
      "            <div class='lightbox' " +
      (lightboxStyleExtra ? "style='" + lightboxStyleExtra + "'" : "") +
      ">" +
      "                <header>" +
      "                    <h4 id='dialog-header-title-" +
      dialogId +
      "'>" +
      (title ? title : "提示") +
      "</h4>" +
      "                    <a id='dialog-header-closebtn-" +
      dialogId +
      "' class='close light-box-close'><i class='icon-close'></i></a>" +
      "                </header>" +
      "                <div id='dialog-body-" +
      dialogId +
      "' class='body' " +
      (bodyStyleExtra ? "style='" + bodyStyleExtra + "'" : "") +
      ">" +
      (bodyHTML ? bodyHTML : "") +
      "                </div>" +
      "                <div id='dialog-footer-" +
      dialogId +
      "' class='footer' " +
      (isShowFooter ? "" : "style='display:none;'") +
      ">" +
      "                    <a id='dialog-footer-cancelbtn-" +
      dialogId +
      "' class='btn btn-light fl' " +
      (notShowCancelButton ? "style='display:none;'" : "") +
      ">" +
      (cancelButtonText ? cancelButtonText : "取消") +
      "</a>" +
      "                    <a id='dialog-footer-okbtn-" +
      dialogId +
      "' class='btn btn-blue fr' " +
      (notShowOkButton ? "style='display:none;'" : "") +
      ">" +
      (okButtonText ? okButtonText : "提交") +
      "</a>" +
      "                </div>" +
      "            </div>" +
      "        </div>" +
      "    </div>" +
      "</div>";

    // 添加到body元素内
    $("body").append(html);

    // 默认的关闭本对话框的实现函数
    var fn_closeDialogDefalt = function (e) {
      //$("#dialog-"+dialogId).hide();
      that.closeDialog(dialogId);
    };

    // 关闭按钮点击事件处理
    $("#dialog-header-closebtn-" + dialogId).click(fn_closeDialogDefalt);
    // 取消按钮
    $("#dialog-footer-cancelbtn-" + dialogId).click(
      fn_cancelCallback ? fn_cancelCallback : fn_closeDialogDefalt
    );
    // 确认按钮
    $("#dialog-footer-okbtn-" + dialogId).click(
      fn_submitCallback ? fn_submitCallback : fn_closeDialogDefalt
    );
  };

  /**
   * 显示一个确认提示弹出框。
   *
   * @param title 对话框标题
   * @param okButtonText 确认按钮上的文字
   * @param content 对话中要显示的提示内容
   * @param dialogId 对话框id，为了防止全局取id对象发生冲突，建议必须使用，请调用 RBChatDialogHelper.nextDialogId() 获取之
   * @param fn_submitCallback 非必须参数，确定按钮点击后的事件处理回调函数
   * @returns {*}
   */
  UIModule7.prototype.showConfrimDialog = function (
    title,
    okButtonText,
    content,
    dialogId,
    fn_submitCallback
  ) {
    // 要显示于对话框中的html内容
    var bodyHTML =
      "<div class='weui-msg'>" +
      "	<div class='weui-msg__icon-area'><i class='weui-icon-waiting weui-icon_msg'></i></div>" +
      "	<div class='weui-msg__text-area'>" +
      //"		<h2 class=\'weui-msg__title\'>"+title+"</h2>"+
      "		<p class='weui-msg__desc'>" +
      content +
      "</p>" +
      "	</div>" +
      "</div>";

    // 先把对话框显示出来
    this.showDialog(
      title, //" "
      "取消",
      okButtonText,
      bodyHTML,
      dialogId,
      null,
      fn_submitCallback,
      true,
      "min-width: 300px;max-width: 350px;",
      "padding: 0;",
      false,
      false
    );


    return dialogId;
  };

  /**
   * 显示一个普通的信息提示弹出框。
   *
   * @param hintContent
   * @returns {*}
   */
  UIModule7.prototype.showAlertDialog = function (title, content, alertType) {
    // 对话框id，为了防止全局取id对象发生冲突，建议必须使用
    var dialogId = this.nextDialogId();

    // 要显示于对话框中的html内容
    var bodyHTML =
      "<div class='weui-msg'>" +
      "	<div class='weui-msg__icon-area'><i class='weui-icon-" +
      alertType +
      " weui-icon_msg'></i></div>" +
      "	<div class='weui-msg__text-area'>" +
      //"		<h2 class=\'weui-msg__title\'>"+title+"</h2>"+
      "		<p class='weui-msg__desc'>" +
      content +
      "</p>" +
      "	</div>" +
      "</div>";

    // 先把对话框显示出来
    this.showDialog(
      title, //" "
      "取消",
      "保存",
      bodyHTML,
      dialogId,
      null,
      null,
      false,
      "min-width: 100px;max-width: 350px;",
      "padding: 0;",
      false,
      false
    );


    return dialogId;
  };

  UIModule7.prototype.showAlertDialog_SUCCESS = function (title, content) {
    return this.showAlertDialog(title, content, "success");
  };

  UIModule7.prototype.showAlertDialog_INFO = function (title, content) {
    return this.showAlertDialog(title, content, "info");
  };

  UIModule7.prototype.showAlertDialog_WARN = function (title, content) {
    return this.showAlertDialog(title, content, "warn");
  };

  UIModule7.prototype.showAlertDialog_ERROR = function (title, content) {
    return this.showAlertDialog(title, content, "error");
  };

  /**
   * 显示一个通用的“无数据”提示信息弹出对话框（该对话框可用于在没有数据的情况下，弹出空数据提示，提升用户体验）。
   *
   * @param title
   * @param content 非必须参数：提示内容
   * @returns {*}
   */
  UIModule7.prototype.showNoDataDialog = function (title, content) {
    // 对话框id，为了防止全局取id对象发生冲突，建议必须使用
    var dialogId = this.nextDialogId();

    // 要显示于对话框中的html内容
    var bodyHTML =
      "<div id='im-verification-reminders-list-empty' class='kchat-talk-list-empty' style='position: inherit;'>" +
      "	<i class='icon-talk1' style='font-size: 60px;'></i>" +
      "	<p>" +
      (content ? content : "暂无数据") +
      "</p>" +
      "</div>";

    // 先把对话框显示出来
    this.showDialog(
      title ? title : "提示",
      "取消",
      "保存",
      bodyHTML,
      dialogId,
      null,
      null,
      false,
      "min-width: 260px;",
      "padding: 0;",
      false,
      false
    );

    return dialogId;
  };

  /**
   * 显示一个“载入中”提示弹出对话框。
   *
   * @param title
   * @param content 非必须参数：提示内容
   * @returns {*}
   */
  //UIModule7.prototype.showLoadingDialog = function(title, content){
  //    // 对话框id，为了防止全局取id对象发生冲突，建议必须使用
  //    var dialogId = this.nextDialogId();
  //
  //    // 要显示于对话框中的html内容
  //    var bodyHTML  = content?content:"数据载入中，请稍候 ...";
  //
  //    // 先把对话框显示出来
  //    this.showDialog(title?title:"提示"
  //        , "取消"
  //        , "保存"
  //        , bodyHTML
  //        , dialogId
  //        , null
  //        , null
  //        , false
  //        , "min-width: 250px;"
  //        , "padding: 20px 20px 20px 20px;");
  //
  //    return dialogId;
  //};

  /**
   * 从服务端查询指定用户的个人信息数据，并在对话框里显示出来。
   *
   * @param use_mail "1"表示用好友的mail地址查找，否则表示用好友的uid查找
   * @param user_mail 用户或好友的mail地址（use_mail为true时本参数必须不为空哦）
   * @param user_uid 用户或好友的uid（use_mail为false时本参数必须不为空哦）
   * @param fn_callback_after_sucess 成功加载到用户数据后的将要调用的回调函数，本参数可为空
   *
   * @see showUserInfo()
   */
  UIModule7.prototype.showUserInfoFromServer = function (
    use_mail,
    user_mail,
    user_uid,
    fn_callback_after_sucess
  ) {
    var that = this;

    // 显示加载中提示
    //var loadingDialogId = this.showLoadingDialog(null, null);
    //var loadingToastId = RBChatToastHelper.showToast_Loading(null);

    // 调用HTTP REST接口：“【接口1008-3-8】获取用户/好友的个人信息”，接口返回值详细情况，详见接口文档或服务端代码。
    // 开始从服务端查询指定uid的用户基本信息，同时尝试在对话框上显示之
    RBChatRestHelper.submitGetUserInfoToServer(
      use_mail,
      user_mail,
      user_uid,
      // 数据读取成功后的回调
      function (returnValue) {
        // 关闭加载中提示
        //that.closeDialog(loadingDialogId);
        //RBChatToastHelper.closeToast(loadingToastId);

        // 服务端返回的是java对象RosterElementEntity的JSON文本
        var ree = JSON.parse(returnValue);

        if (ree) {
          if (fn_callback_after_sucess) fn_callback_after_sucess();

          that.showUserInfo(ree);
        } else {
          RBChatUtils.logToConsole(
            "[前端-GET-【接口1008-3-8】用户/好友的个人信息获取接口返回值解析后] 数据为空，" +
            "无需进入ui处理代码。(returnValue=" +
            returnValue +
            ")",
            true
          );

          //alert('没有该用户的信息数据！');
          that.showAlertDialog_WARN(
            "查无此人",
            "没有查到该用户的信息数据，请确认您输入的UID或邮箱是否正确后再试！"
          );
        }
      },
      // 数据读取失败后的回调
      function (errorThrownStr) {
        // 关闭加载中提示
        //that.closeDialog(loadingDialogId);
        //RBChatToastHelper.closeToast(loadingToastId);

        //alert('用户的基本信息数据加载出错，原因是：'+errorThrownStr);
        RBChatDialogHelper.showAlertDialog_WARN(
          "加载失败",
          "用户的基本信息数据加载出错，可能是网络故障，请稍后再试！"
        );
      },
      true,
      null
    );
  };

  /**
   * 显示用户信息内容（UI用弹出Dialog的方式）.
   *
   * @param ree RosterElementEntity对象（对应字段详见：
   * http://docs.52im.net/extend/docs/api/rainbowchatserver4_pro/com/x52im/rainbowchat/http/logic/dto/RosterElementEntity.html）。
   *
   * @see RBChatChattingContentPaneUI.showSingerUserBaseInfo(ree)
   */
  UIModule7.prototype.showUserInfo = function (ree) {
    var that = this;

    // 对话框id，为了防止全局取id对象发生冲突，建议必须使用
    var dialogId = this.nextDialogId();

    // 用户的个人信息主要字段值
    var uid = ree.user_uid;
    var nickname = ree.nickname;
    var whatsup = ree.whatsUp;
    var mail = ree.user_mail;
    var register_time = ree.register_time;
    var latest_login_time = ree.latest_login_time;
    var latest_login_ip = ree.latest_login_ip;
    var userDesc = ree.userDesc;

    var isMan = "1" == ree.user_sex;
    var isFriend = RosterProvider.isUserInRoster(uid);

    // true表示是本地用户，否则不是
    var isMe = LocalUserInfo.getObj().user_uid == uid;

    if (latest_login_time)
      latest_login_time = RBChatUtils.utcTimestampToString(latest_login_time);
    else latest_login_time = "从未登陆";

    if (!whatsup) whatsup = "此人超懒，什么都没留下...";

    if (!userDesc) userDesc = "没有更多说明...";

    // 要显示于对话框中的form表单html内容
    var bodyHTML =
      "<div class='chat-user-info scrollbar-auto' style='position: relative;min-width: 420px;'>" +
      "	<div class='chat-user-info-headinfo'>" +
      "		<div class='avatar-wrapper' style='position: relative;'>" +
      "			<img src='images/default_local_avatar.png'>" +
      "			<a target='_blank' href='" +
      RBChatUtils.getUserAvatarDownloadURL(uid, true) +
      "'>" +
      "               <img id='im-panel-main-rightdetail-content-user-avatar_" +
      dialogId +
      "' src='" +
      RBChatUtils.getUserAvatarDownloadURL(uid, true) +
      "'>" +
      "           </a>" +
      (isMe
        ? "<input type='file' name='im-panel-main-rightdetail-content-user-uploadavatar_" +
        dialogId +
        "' id='im-panel-main-rightdetail-content-user-uploadavatar_" +
        dialogId +
        "' />"
        : "") +
      "		</div>" +
      "		<div class='info'>" +
      "			<h4 title='" +
      nickname +
      "'>" +
      nickname +
      "</h4>" +
      "			<a id='im-panel-main-rightdetail-content-user-whatsup_" +
      dialogId +
      "' class='whatsup' title='" +
      whatsup +
      "'>" +
      whatsup +
      "</a>" +
      "		</div>" +
      "		<img style='right: 20px;' class='sex' title='" +
      (isMan ? "性别：男" : "性别：女") +
      "' src='" +
      (isMan
        ? "images/sns_friend_list_form_item_male_img.png"
        : "images/sns_friend_list_form_item_female_img.png") +
      "'>" +
      (isMe
        ? ""
        : isFriend
          ? ""
          : '<span class="guest_flag" title="陌生人">陌生人</span>') +
      "		<div class='clear' style='clear: both;'></div>" +
      "	</div>" +
      "	<dl>" +
      "		<dt>基本信息</dt>" +
      "		<dd><span class='label'>ID号：</span><span class='content'>" +
      uid +
      "</span></dd>" +
      "		<dd><span class='label'>邮箱：</span><span class='content'>" +
      mail +
      "</span></dd>" +
      "		<dd><span class='label'>注册时间：</span><span class='content'>" +
      register_time +
      "</span></dd>" +
      "		<dd><span class='label'>最近登陆：</span><span class='content'>" +
      latest_login_time +
      "</span></dd>" +
      "		<dd><span class='label'>最近 IP：</span><span class='content'>" +
      latest_login_ip +
      "</span></dd>" +
      "	</dl>" +
      "	<dl>" +
      "		<dt>其它说明</dt>" +
      "		<dd>" +
      "			<span style='max-width: 400px;' class='content'>" +
      userDesc +
      "</span>" +
      "		</dd>" +
      "	</dl>" +
      "</div>";

    // isMe=true 用于显示用地用户的个人信息时
    if (isMe) {
      // 点击保存按钮要执行的回调函数
      var fn_submitCallbackDefault = function () {
        that.closeDialog(dialogId);

        // 如果查看的是本地用户的个人信息，此事将显示修改个人信息的对话框
        if (isMe) {
          that.showLocalUserInfoEdit();
        }
      };

      // 显示对话框
      that.showDialog(
        "我的个人信息",
        "取消",
        "修改信息",
        bodyHTML,
        dialogId,
        null,
        fn_submitCallbackDefault,
        true,
        null,
        null,
        false,
        false
      );

      // 本地用户时，要初始化头像文件上传组件，方便本地用户修改头像 @since 1.6
      that.initLocalAvatarFileUplodifive5(
        $("#im-panel-main-rightdetail-content-user-uploadavatar_" + dialogId),
        $("#im-panel-main-rightdetail-content-user-avatar_" + dialogId)
      );
    }
    // 否则显示的是别人的信息
    else {
      // 如果已是好友关系
      if (isFriend) {
        // 显示对话框
        that.showDialog(
          "好友信息",
          null,
          null,
          bodyHTML,
          dialogId,
          null,
          null,
          false,
          null,
          null,
          false,
          false
        );
      }
      // 否则对方是陌生人
      else {
        // 点击“试试临时聊天”按钮要执行的回调函数
        var fn_cancelCallback = function () {
          that.closeDialog(dialogId);

          //** 以下代码用于实现进入临时聊天逻辑
          // 构建一个临于聊天的首页“消息”item行需要的数据对象
          var alarmMessageDTO = AlarmsProvider.createATempChatMsgAlarm(
            MsgType.TYPE_TEXT,
            "现在开始临时聊天吧.",
            nickname,
            uid,
            0
          );
          // 将临时聊天titem插入或更新到首页“消息”item
          RBChatAlarmsUI.insertOrUpdate(alarmMessageDTO, true);
          // 默认选中此item（就可以马上开始聊天了哟）
          RBChatAlarmsUI.selectedItem(
            alarmMessageDTO.alarmMessageType,
            alarmMessageDTO.dataId
          );
        };

        // 点击“加为好友”按钮要执行的回调函数
        var fn_submitCallback = function () {
          //that.closeDialog(dialogId);
          // 显示“发送加好友请求”对话框
          that.showSendAddFriendReqForm(uid, nickname);
        };

        // 显示对话框
        that.showDialog(
          "用户信息",
          "试试临时聊天",
          "加为好友",
          bodyHTML,
          dialogId,
          fn_cancelCallback,
          fn_submitCallback,
          true,
          null,
          null,
          false,
          false
        );
      }
    }

    // 在对话框架中单独显示完整的个性签名内容
    $("#im-panel-main-rightdetail-content-user-whatsup_" + dialogId).click(
      function () {
        RBChatDialogHelper.showAlertDialog_INFO("个性签名", whatsup);
      }
    );
  };

  /**
   * 显示本地用户的个性签名编辑对话框。
   *
   * @returns {UIModule7}
   */
  UIModule7.prototype.showLocalUserWhatsupEdit = function () {
    var that = this;
    // 读取个人信息
    var localUserInfoRee = LocalUserInfo.getObj();

    if (localUserInfoRee) {
      // 对话框id，为了防止全局取id对象发生冲突，建议必须使用
      var dialogId = this.nextDialogId();

      // 个人信息主要可以修改字段
      var uid = localUserInfoRee.user_uid;
      var whatsup = localUserInfoRee.whatsUp; // 修改前的个性签名

      // 要显示于对话框中的form表单html内容
      var bodyHTML =
        "<form>" +
        "	<ul>" +
        "		<li>" +
        "		<div>" +
        "			<textarea id='dialog-editwhatsup-form-whatsup-" +
        dialogId +
        "' maxlength='60' class='ember-text-area' style='margin: 0px; height: 75px; width: 300px;' placeholder='说点什么 ...' title='个性签名最多可输入60个字符。'>" +
        (whatsup ? whatsup : "") +
        "</textarea>" +
        "			<p class='hint'><i class='icon-info' ></i>最多可输入60个字符</p>" +
        "		</div>" +
        "		</li>" +
        "	</ul>" +
        "</form>";

      // 点击保存按钮要执行的回调函数
      var fn_submitCallback = function () {
        // 新的个性签名
        var newWhatsup = $.trim(
          $("#dialog-editwhatsup-form-whatsup-" + dialogId).val()
        );

        // 如果内容没有改变，就不需要提交服务器了
        if (whatsup == newWhatsup) {
          // 先关闭当前修改对话框
          that.closeDialog(dialogId);
          return;
        }

        // 调用HTTP REST接口：“【接口1008-1-22】修改用户What'sUp（个性签名）”，具体参数和返回值，详见接口文档或服务端代码。
        RBChatRestHelper.submitUserWhatsUpModifiyToServer(
          uid,
          newWhatsup,
          // 成功后的回调
          function (returnValue) {
            if (returnValue) {
              // 返回值为1 表示更新成功，否则失败（详见http rest 手册中的“【接口1008-1-22】”的返回值说明）
              if ("1" == returnValue) {
                // 先关闭当前修改对话框
                that.closeDialog(dialogId);

                //alert('个人信息修改成功！');
                RBChatToastHelper.showToast_OK("修改成功", null);

                // 修改成功后，将数据更新到缓存中
                localUserInfoRee.whatsUp = newWhatsup;
                // 刷新本地缓存
                // isconsole && console.log("--1---localUserInfoRee", localUserInfoRee);
                LocalUserInfo.update(localUserInfoRee);

                // 刷新界面显示
                RBChatLocalUserUI.refresh();

                return;
              } else {
                //alert('个人信息修改失败，请稍后再试！');
                RBChatDialogHelper.showAlertDialog_ERROR(
                  "修改失败",
                  "个性签名修改失败，请稍后再试！"
                );
              }
            }
          },
          // 失败后的回调
          function (errorThrownStr) {
            //alert('个人信息修改失败了，原因是：'+errorThrownStr);
            RBChatDialogHelper.showAlertDialog_ERROR(
              "修改失败",
              "个性签名修改失败，可能是网络故障，请稍后再试！"
            );
          }
        );
      };

      // 显示对话框
      that.showDialog(
        "编辑个性签名",
        "取消",
        "保存",
        bodyHTML,
        dialogId,
        null,
        fn_submitCallback,
        true,
        "min-width: 0px;",
        null,
        false,
        false
      );
    }
  };

  /**
   * 显示本地用户登陆码的修改对话框。
   */
  UIModule7.prototype.showPasswordEdit = function () {
    var that = this;
    // 读取个人信息
    var localUserInfoRee = LocalUserInfo.getObj();

    if (localUserInfoRee) {
      var uid = localUserInfoRee.user_uid;
      // 对话框id，为了防止全局取id对象发生冲突，建议必须使用
      var dialogId = this.nextDialogId();

      // 要显示于对话框中的form表单html内容
      var bodyHTML =
        "<form>" +
        "	<ul>" +
        "		<li>" +
        "			<div class='left'><label>原密码：</label></div>" +
        "			<div class='right'>" +
        "				<input id='dialog-modifypsw-form-oldpsw-" +
        dialogId +
        "' maxlength='16' class='text ember-text-field' type='password' placeholder='请输入原密码'>" +
        "			</div>" +
        "		</li>" +
        "		<li>" +
        "			<div class='left'><label>新密码：</label></div>" +
        "			<div class='right'>" +
        "				<input id='dialog-modifypsw-form-newpsw-" +
        dialogId +
        "' maxlength='16' class='text ember-text-field' type='password' placeholder='请输入新密码'>" +
        "			</div>" +
        "		</li>" +
        "		<li>" +
        "			<div class='left' style='width: 76px;'><label>确认新密码：</label></div>" +
        "			<div class='right'>" +
        "				<input id='dialog-modifypsw-form-newpsw2-" +
        dialogId +
        "' maxlength='16' class='text ember-text-field' type='password' placeholder='请再次输入新密码'>" +
        "				<p class='hint'><i class='icon-lock' style='font-size: 14px;' ></i>新密码至少6个字符，可使用特殊符号.</p>" +
        "			</div>" +
        "		</li>" +
        "	</ul>" +
        "</form>";

      // 点击保存按钮要执行的回调函数
      var fn_submitCallback = function () {
        var oldPassword = $.trim(
          $("#dialog-modifypsw-form-oldpsw-" + dialogId).val()
        );
        var newPassword = $.trim(
          $("#dialog-modifypsw-form-newpsw-" + dialogId).val()
        );
        var confirmNewPassword = $.trim(
          $("#dialog-modifypsw-form-newpsw2-" + dialogId).val()
        );

        // 当前密码是否为空
        if (RBChatUtils.isStringEmpty(oldPassword)) {
          RBChatDialogHelper.showAlertDialog_INFO(
            "友情提示",
            "旧密码不可为空！"
          );
          return;
        }

        // 新密码是否为空
        if (RBChatUtils.isStringEmpty(newPassword)) {
          RBChatDialogHelper.showAlertDialog_INFO(
            "友情提示",
            "新密码不可为空！"
          );
          return;
        }

        // 确认密码是否为空
        if (RBChatUtils.isStringEmpty(confirmNewPassword)) {
          RBChatDialogHelper.showAlertDialog_INFO(
            "友情提示",
            "确认密码不可为空！"
          );
          return;
        }

        // 两次输入新密码是否一致
        if (!(newPassword == confirmNewPassword)) {
          RBChatDialogHelper.showAlertDialog_INFO(
            "友情提示",
            "确认密码与新密码不相符，请再次输入！"
          );
          return;
        }

        // 新密码长度是否大于6
        if (newPassword.length < 6) {
          RBChatDialogHelper.showAlertDialog_INFO(
            "友情提示",
            "密码不能少于6个字符！"
          );
          return;
        }

        // 旧登录密码与新密码是相同的（未修改！）
        if (oldPassword == newPassword) {
          RBChatDialogHelper.showAlertDialog_INFO(
            "友情提示",
            "新密码和旧密码相同，请输入不同的密码！"
          );
          return;
        }

        // 调用HTTP REST接口：“【接口1008-1-9】修改登陆密码接口”，具体参数和返回值，详见接口文档或服务端代码。
        RBChatRestHelper.submitUserPasswordModifiyToServer(
          oldPassword,
          newPassword,
          uid,
          // 成功后的回调
          function (returnValue) {
            if (returnValue) {
              // // 返回值：1 表示更新成功，0 表示失败，2 表示原密码不正确（详见http rest 手册中的“【接口1008-1-9】”的返回值说明）
              if ("1" == returnValue) {
                // 先关闭当前修改对话框
                that.closeDialog(dialogId);

                RBChatToastHelper.showToast_OK("修改成功", null);
                return;
              } else if ("2" == returnValue) {
                RBChatDialogHelper.showAlertDialog_WARN(
                  "修改失败",
                  "原密码输入有误，请确认！"
                );
              } else {
                RBChatDialogHelper.showAlertDialog_WARN(
                  "修改失败",
                  "密码修改失败，请稍后再试！"
                );
              }
            }
          },
          // 失败后的回调
          function (errorThrownStr) {
            RBChatDialogHelper.showAlertDialog_ERROR(
              "修改失败",
              "登陆密码修改失败，可能是网络故障，请稍后再试！"
            );
          }
        );
      };

      // 显示对话框
      that.showDialog(
        "修改登陆密码",
        "取消",
        "保存",
        bodyHTML,
        dialogId,
        null,
        fn_submitCallback,
        true,
        null,
        null,
        false,
        false
      );
    }
  };

  /**
   * 显示本地用户个人信息的编辑对话框。
   */
  UIModule7.prototype.showLocalUserInfoEdit = function () {
    var that = this;

    // 读取个人信息
    var localUserInfoRee = LocalUserInfo.getObj();

    if (localUserInfoRee) {
      // 对话框id，为了防止全局取id对象发生冲突，建议必须使用
      var dialogId = this.nextDialogId();

      // 个人信息主要可以修改字段
      var uid = localUserInfoRee.user_uid;
      var nickname = localUserInfoRee.nickname;
      var whatsup = localUserInfoRee.whatsUp; // 个性签名
      var userDesc = localUserInfoRee.userDesc; // 其它说明
      var isMan = "1" == localUserInfoRee.user_sex; // 性别：true表示男、否则表示女

      // 要显示于对话框中的form表单html内容
      var bodyHTML =
        "<form>" +
        "	<ul>" +
        "		<li>" +
        "			<div class='left'><label>昵称：</label></div>" +
        "			<div class='right'>" +
        "				<input id='dialog-modifyuserinfo-form-nickname-" +
        dialogId +
        "' maxlength='20' class='text ember-text-field' type='text' value='" +
        nickname +
        "' placeholder='昵称最多允许20个字符'>" +
        "			</div>" +
        "		</li>" +
        "		<li>" +
        "			<div class='left'><label>性别：</label></div>" +
        "			<div class='right'>" +
        "				<label style=' margin: 0 10px 0 0px;'>" +
        "					<input name='dialog-modifyuserinfo-form-sex-" +
        dialogId +
        "' class='radio-or-checkbox' type='radio' " +
        (isMan ? "checked='checked'" : "") +
        " value='1'>男</label>" +
        "				<label>" +
        "					<input name='dialog-modifyuserinfo-form-sex-" +
        dialogId +
        "' class='radio-or-checkbox' type='radio' " +
        (isMan ? "" : "checked='checked'") +
        " value='0'>女</label>" +
        "			</div>" +
        "		</li>" +
        "		<li>" +
        "			<div class='left'><label>个人签名：</label></div>" +
        "			<div class='right'>" +
        "				<textarea id='dialog-modifyuserinfo-form-whatsup-" +
        dialogId +
        "' maxlength='60' class='ember-text-area' style='margin: 0px; height: 55px; width: 282px;' placeholder='说点什么 ...' title='* 最多可输入60个字符'>" +
        whatsup +
        "</textarea>" +
        "				<p class='hint'><i class='icon-info' ></i>最多可输入60个字符</p>" +
        "			</div>" +
        "		</li>" +
        "		<li>" +
        "			<div class='left'><label>其它说明：</label></div>" +
        "			<div class='right'>" +
        "				<textarea id='dialog-modifyuserinfo-form-othercaption-" +
        dialogId +
        "' maxlength='250' class='ember-text-area' style='margin: 0px; height: 80px; width: 282px;' placeholder='输入其它说明 ...' title='* 最多可输入250个字符'>" +
        userDesc +
        "</textarea>" +
        "				<p class='hint'><i class='icon-info' ></i>最多可输入250个字符</p>" +
        "			</div>" +
        "		</li>" +
        "	</ul>" +
        "</form>";

      // 点击保存按钮要执行的回调函数
      var fn_submitCallback = function () {
        // 取出界面上form表单字段内容
        var newNickname = $.trim(
          $("#dialog-modifyuserinfo-form-nickname-" + dialogId).val()
        );
        var newSex = $(
          "input:radio[name=dialog-modifyuserinfo-form-sex-" +
          dialogId +
          "]:checked"
        ).val();
        var newWhatsup = $.trim(
          $("#dialog-modifyuserinfo-form-whatsup-" + dialogId).val()
        );
        var newOthercaption = $.trim(
          $("#dialog-modifyuserinfo-form-othercaption-" + dialogId).val()
        );

        // isconsole && console.info(
        //   "【本次将修改为的新的个人信息】 newNickname=" +
        //   newNickname +
        //   ",newSex=" +
        //   newSex +
        //   ",newWhatsup=" +
        //   newWhatsup +
        //   ",newOthercaption=" +
        //   newOthercaption
        // );

        if (newNickname.length === 0) {
          alert("昵称不能为空哦！");
          return;
        }

        // 调用HTTP REST接口：“【接口1008-1-25】更新昵称、性别、个性签名、个人其它说明”，具体参数和返回值，详见接口文档或服务端代码。
        RBChatRestHelper.submitUserInfoModifiyToServer(
          newNickname,
          newSex,
          newWhatsup,
          newOthercaption,
          uid,
          // 成功后的回调
          function (returnValue) {
            if (returnValue) {
              // 返回值为1 表示更新成功，否则失败（详见http rest 手册中的“【接口1008-1-25】”的返回值说明）
              if ("1" == returnValue) {
                // 先关闭当前修改对话框
                that.closeDialog(dialogId);

                //alert('个人信息修改成功！');
                RBChatToastHelper.showToast_OK("修改成功", null);

                // 修改成功后，将数据更新到缓存中
                localUserInfoRee.nickname = newNickname;
                localUserInfoRee.whatsUp = newWhatsup;
                localUserInfoRee.userDesc = newOthercaption;
                localUserInfoRee.user_sex = newSex;
                // 刷新本地缓存
                // isconsole && console.log("--2---localUserInfoRee", localUserInfoRee);
                LocalUserInfo.update(localUserInfoRee);

                // 刷新界面显示
                RBChatLocalUserUI.refresh();

                return;
              } else {
                //alert('个人信息修改失败，请稍后再试！');
                RBChatDialogHelper.showAlertDialog_ERROR(
                  "修改失败",
                  "个人信息修改失败，请稍后再试！"
                );
              }
            }
          },
          // 失败后的回调
          function (errorThrownStr) {
            //alert('个人信息修改失败了，原因是：'+errorThrownStr);
            RBChatDialogHelper.showAlertDialog_ERROR(
              "修改失败",
              "个人信息修改失败，可能是网络故障，请稍后再试！"
            );
          }
        );
      };

      // 显示对话框
      that.showDialog(
        "修改个人信息",
        "取消",
        "保存",
        bodyHTML,
        dialogId,
        null,
        fn_submitCallback,
        true,
        null,
        null,
        false,
        false
      );
    }
  };

  /**
   * 显示未处理的好友请求对话框（及相关功能逻辑都要此函数中实现）。
   */
  UIModule7.prototype.showOfflineAddFriendsReq = function () {
    var that = this;

    // 读取本地用户的个人信息
    var localUserInfoRee = LocalUserInfo.getObj();
    if (localUserInfoRee) {
      // 本地用户的uid
      var uid = localUserInfoRee.user_uid;

      // 调用HTTP REST接口：“【接口1008-4-7】获取离线加好友请求”，具体参数和返回值，详见接口文档或服务端代码。
      RBChatRestHelper.submitGetOfflineAddFriendsReqToServer(
        uid,
        // 成功后的回调
        function (returnValue) {
          if (returnValue) {
            // 服务端返回的是一维RosterElementEntity对象数组
            var reqsList = JSON.parse(returnValue);

            // 如果返回数据不为空
            if (reqsList && reqsList.length > 0) {
              RBChatUtils.logToConsole(
                "【showOfflineAddFriendsReq】服务端返回的加好友请求数据行数：" +
                reqsList.length
              );

              // 构建所有item的html
              var itemsHTML = "";
              // 是否有item行
              var isHasItems = reqsList.length > 0;

              // 用数据构建好友请求处理列表的html
              for (var i = 0; i < reqsList.length; i++) {
                // 每一个好友请求元数据，都是一个完整的RosterElementEntity对象（详见【接口1008-4-7】接口文档或服务端代码）
                var reqData = reqsList[i];

                // 好友请求者的uid
                var reqUserUid = reqData.user_uid;
                // 好友请求者的昵称
                var reqUserNickname = reqData.nickname;
                // 请求时间
                var reqTime = RBChatUtils.utcTimestampToStringWithPattern(
                  reqData.ex10,
                  "yy/MM/dd hh:mm"
                ); // ex10字段内容的约定详见接口文档或服务端代码

                RBChatUtils.logToConsole(
                  "》》》》》该行加好友请求元数据为：" +
                  reqData +
                  ", " +
                  JSON.stringify(reqData)
                );

                // 将每一个item的html拼接起来
                itemsHTML +=
                  "<li id='im-verification-reminders_li_" +
                  reqUserUid +
                  "' srcuid='" +
                  reqUserUid +
                  "' dataindex='" +
                  i +
                  "' title='UID: " +
                  reqUserUid +
                  "'>" +
                  "	<div>" +
                  "		<a class='top-tag' title='Current Tag'></a>" +
                  "		<div class='avatar-source human'>" +
                  //"		<img src=\'../images/main_alarms_chat_message_icon.png\'>"+
                  "		<img  src='" +
                  RBChatUtils.getUserAvatarDownloadURL(reqUserUid, true) +
                  "'>" +
                  "		</div>" +
                  "		<div class='info'>" +
                  "		<h4>" +
                  "			<span class='msg_title'>确认提醒</span>" +
                  "			<span id='im-verification-reminders_li_msgtime_" +
                  reqUserUid +
                  "' class='msg_time'>" +
                  reqTime +
                  "</span>" +
                  "		</h4>" +
                  "		<p>" +
                  "			<span id='im-verification-reminders_li_msgcontent_" +
                  reqUserUid +
                  "' title='" +
                  reqUserNickname +
                  " 邀请您成为好友'>" +
                  reqUserNickname +
                  " 邀请您成为好友</span>" +
                  "			<a id='im-verification-reminders_li_rejectbtn_" +
                  reqUserUid +
                  "' srcuid='" +
                  reqUserUid +
                  "' actiontype='1' class='btn btn-light reject'>拒绝</a>" +
                  "			<a id='im-verification-reminders_li_agreebtn_" +
                  reqUserUid +
                  "' srcuid='" +
                  reqUserUid +
                  "' actiontype='0' class='btn btn-light agree'>同意</a>" +
                  "		</p>" +
                  "		</div>" +
                  "	</div>" +
                  "</li>";
              }

              // 将拼接好的html整好到即将到放dialog中的body的html中
              var bodyHTML =
                "<div id='im-verification-reminders-list-wrapper' class='kchat-im-panel-userlist'>" +
                "	<div>" +
                "		<div class='kchat-talk-list-group'>" +
                //			<!-- 当列表数据为空时要显示的提示信息 -->
                "			<div id='im-verification-reminders-list-empty' class='kchat-talk-list-empty' " +
                (isHasItems ? "style='display: none;'" : "") +
                ">" +
                "				<i class='icon-talk1' style='font-size: 60px;'></i>" +
                "				<p>好友请求已全部处理</p>" +
                "			</div>" +
                //			<!-- 动态组织的数据UI -->
                (isHasItems
                  ? "<ul id='im-verification-reminders-list-content'>" +
                  itemsHTML +
                  "</ul>"
                  : "") +
                "		</div>" +
                "	</div>" +
                "</div>";

              // 所有item的html拼接完成后，显示在对话模框里
              //that.setDialogBody(dialogId, bodyHTML);
              // 对话框id，为了防止全局取id对象发生冲突，建议必须使用
              var dialogId = that.nextDialogId();
              // 先把对话框显示出来
              that.showDialog(
                "加好友请求",
                "取消",
                "保存",
                bodyHTML,
                dialogId,
                null,
                null,
                false,
                "max-width: 500px;",
                "padding: 0;",
                false,
                false
              );

              // 为每一行item里的“同意”、“拒绝”按钮添加点击事件（必须要等到html是示到页面里后才能加事件，否则无法操作DOM对象哟）
              var fn_clickButton = function (event) {
                // 取出uid值
                var srcUid = $(this).attr("srcuid");
                // 取出action类型(见上方的html拼接内容， 0-表示同意、1-表示拒绝)
                var actionType = $(this).attr("actiontype");

                //alert('对'+srcUid+'点击了'+actionType+'！！！！');

                // 本地用户的个人信息
                var localUserInfo = LocalUserInfo.getObj();
                if (!localUserInfo) {
                  //alert('本地用户数据不存在，请重新登陆后再试！');
                  RBChatDialogHelper.showAlertDialog_WARN(
                    "温馨提示",
                    "本地用户数据不存在，请重新登陆后再试！"
                  );
                  return;
                }

                // 回调函数：用于判断当item数为0时，自动切换到“空数据”的UI显示
                var checkItemsCount = function () {
                  // 余下的未处理行数
                  var itemsCount = $(
                    "#im-verification-reminders-list-content"
                  ).children().length;
                  // 如果未处理数为0，则显示空UI，提升用户体验
                  if (itemsCount === 0) {
                    $("#im-verification-reminders-list-content").hide();
                    $("#im-verification-reminders-list-empty").show();
                  }

                  // 返回未处理的总行数
                  return itemsCount;
                };

                // 点击的是"同意"
                if ("0" == actionType) {
                  // 调用HTTP REST接口：“【接口1008-3-8】获取用户/好友的个人信息”，接口返回值详细情况，详见接口文档或服务端代码。
                  RBChatRestHelper.submitPROCESS_ADD$FRIEND$REQ_B$TO$SERVER_AGREE(
                    srcUid,
                    localUserInfo.user_uid,
                    localUserInfo.nickname,
                    // 数据读取成功后的回调
                    function (returnValue) {
                      RBChatToastHelper.showToast_OK("已同意", function () {
                        // 从item列表中移除此行
                        $("#im-verification-reminders_li_" + srcUid).remove();

                        // 判断item是否已为空（即请求是否已全部处理完成）
                        var remainingCount = checkItemsCount();
                        // 用当前余下的未处理好友请求数更新首页“消息”上的未处理好友未读数显示
                        RBChatAlarmsUI.setUnread_for_addFriendReq(
                          remainingCount
                        );
                      });
                    },
                    // 数据读取失败后的回调
                    function (errorThrownStr) {
                      //alert('\"同意\"用户'+srcUid+'的加友请求处理失败了！');
                      RBChatDialogHelper.showAlertDialog_WARN(
                        "处理失败了",
                        '"同意"用户' +
                        srcUid +
                        "的加友请求处理失败了，可能是网络故障，请稍后再试！"
                      );
                    }
                  );
                }
                // 点击的是"拒绝"
                else if ("1" == actionType) {
                  // 调用HTTP REST接口：“【接口1008-3-8】获取用户/好友的个人信息”，接口返回值详细情况，详见接口文档或服务端代码。
                  RBChatRestHelper.submitPROCESS_ADD$FRIEND$REQ_B$TO$SERVER_REJECT(
                    srcUid,
                    localUserInfo.user_uid,
                    localUserInfo.nickname,
                    // 数据读取成功后的回调
                    function (returnValue) {
                      RBChatToastHelper.showToast_OK("已拒绝", function () {
                        // 从item列表中移除此行
                        $("#im-verification-reminders_li_" + srcUid).remove();

                        // 判断item是否已为空（即请求是否已全部处理完成）
                        var remainingCount = checkItemsCount();
                        // 用当前余下的未处理好友请求数更新首页“消息”上的未处理好友未读数显示
                        RBChatAlarmsUI.setUnread_for_addFriendReq(
                          remainingCount
                        );
                      });
                    },
                    // 数据读取失败后的回调
                    function (errorThrownStr) {
                      //alert('\"拒绝\"用户'+srcUid+'的加友请求处理失败了！');
                      RBChatDialogHelper.showAlertDialog_WARN(
                        "处理失败了",
                        '"拒绝"用户' +
                        srcUid +
                        "的加友请求处理失败了，可能是网络故障，请稍后再试！"
                      );
                    }
                  );
                }

                //阻止点击事件继续冒泡（否则事件又要传递到item了，从而触发item的点击事件处理）
                event.stopPropagation();
              };

              // 实现点击iten显示该用户的个人信息的事件处理
              var fn_clickItem = function () {
                // 取出uid值
                var srcUid = $(this).attr("srcuid");
                // 该行item所对应的返回数据中的数组索引
                var dataIndex = $(this).attr("dataIndex");

                if (srcUid && dataIndex) {
                  // 每一个好友请求元数据，都是一个完整的RosterElementEntity对象（详见【接口1008-4-7】接口文档或服务端代码）
                  var reqData = reqsList[dataIndex];

                  // 先关闭当前对话框
                  //that.closeDialog(dialogId);
                  // 再显示该用户的个人信息
                  that.showUserInfo(reqData);
                }
              };

              // 将事件循环添加到html的DOM对象上
              if (isHasItems) {
                for (var i = 0; i < reqsList.length; i++) {
                  // 每一个好友请求元数据，都是一个完整的RosterElementEntity对象（详见【接口1008-4-7】接口文档或服务端代码）
                  var reqData = reqsList[i];
                  var reqUserUid = reqData.user_uid;

                  // 为每一行的按钮增加点击事件
                  $(
                    "#im-verification-reminders_li_agreebtn_" + reqUserUid
                  ).click(fn_clickButton);
                  $(
                    "#im-verification-reminders_li_rejectbtn_" + reqUserUid
                  ).click(fn_clickButton);
                  // 为每一行的item增加点击事件
                  $("#im-verification-reminders_li_" + reqUserUid).click(
                    fn_clickItem
                  );
                }
              }
            }
            // 当服务端返回的请求数据为空时
            else {
              RBChatUtils.logToConsole(
                "【showOfflineAddFriendsReq】服务端返回的加好友请求数据为空，本次拉取已结束。"
              );

              // 给一个空数据提示，提升用户体验
              that.showNoDataDialog(null, "暂无好友请求");
            }

            //** 以下代码用于更新“首页”上的未处理好友请求Alarm上的未读数（为了防止某些情况下手机端并未能同步
            //** 实际的服务端未处时好友请求数，正好借本界面中加载最新好友请求数据的机会刷新一下，既能省一次单独
            //** 的网络调用，又能把“首页”的未处理好友请求Alarm的item上未读数同步，一举两得）
            if (reqsList && reqsList.length > 0) {
              RBChatAlarmsUI.setUnread_for_addFriendReq(reqsList.length);
            } else {
              RBChatAlarmsUI.setUnread_for_addFriendReq(0);
            }
          }
        },
        // 失败后的回调
        function (errorThrownStr) {
          //alert('加好友请求数据获取失败了，原因是：'+errorThrownStr);
          RBChatDialogHelper.showAlertDialog_WARN(
            "加载失败",
            "加好友请求数据获取失败了，可能是网络故障，请稍后再试！"
          );
        }
      );
    }
  };

  /**
   * 显示“查找用户/好友”对话框。
   */
  UIModule7.prototype.showQueryUserForm = function () {
    var that = this;

    // 对话框id，为了防止全局取id对象发生冲突，建议必须使用
    var dialogId = that.nextDialogId();

    // 要显示于对话框中的form表单html内容
    var bodyHTML =
      "<form>" +
      "	<ul>" +
      "		<li>" +
      "			<div>" +
      "				<i class='icon-search' style='position: absolute;left: 10px;top: 10px;font-size: 15px;color: #9d9d9d;' ></i>" +
      "				<input id='dialog-queryuser-form-uidormail-" +
      dialogId +
      "' maxlength='50' class='text ember-text-field' type='text' placeholder='UID或Email' style='padding: 0px 0 0px 32px; width: 300px;'>" +
      "				<p class='hint'><i class='icon-info' ></i>请输入用户的ID号或注册邮箱哦</p>" +
      "			</div>" +
      "		</li>" +
      "	</ul>" +
      "</form>";

    // 点击保存按钮要执行的回调函数
    var fn_submitCallback = function () {
      // 取出界面上form表单字段内容
      var uidOrMail = $.trim(
        $("#dialog-queryuser-form-uidormail-" + dialogId).val()
      );

      if (uidOrMail.length === 0) {
        alert("查找内容不能为空哦！");
        return;
      }
      if (
        !RBChatUtils.stringIsInt(uidOrMail) &&
        !RBChatUtils.stringIsEmail(uidOrMail)
      ) {
        alert("只能输入UID或邮箱哦！");
        return;
      }

      // true表示用好友的mail地址查找，否则表示用好友的uid查找
      var isUseMail = RBChatUtils.stringIsEmail(uidOrMail);

      //alert("输入的内容是："+uidOrMail+', isUseMail='+isUseMail);

      // 提交服务端查询并显示结果
      that.showUserInfoFromServer(isUseMail, uidOrMail, uidOrMail, function () {
        // 用户信息加载成后，关闭当前查询对话框
        that.closeDialog(dialogId);
      });
    };

    // 显示对话框
    that.showDialog(
      "查找用户",
      "取消",
      "开始查找",
      bodyHTML,
      dialogId,
      null,
      fn_submitCallback,
      true,
      "min-width: 0px;",
      null,
      false,
      false
    );
  };

  /**
   * 显示“发送加友请求”对话框（含功能逻辑的实现）。
   *
   * @param friendUserUid 被加者的uid
   * @param friendUserNickName 被加者的昵称
   */
  UIModule7.prototype.showSendAddFriendReqForm = function (
    friendUserUid,
    friendUserNickName
  ) {
    var that = this;

    // 对话框id，为了防止全局取id对象发生冲突，建议必须使用
    var dialogId = that.nextDialogId();

    // 要显示于对话框中的form表单html内容
    var bodyHTML =
      "<form>" +
      "	<ul>" +
      "		<li>" +
      "			<div>" +
      "				<textarea id='dialog-addfriendreq-form-sayhi-" +
      dialogId +
      "' maxlength='100' class='ember-text-area' placeholder='对" +
      friendUserNickName +
      "说点什么 ...' style='margin: 0px; height: 110px; width: 320px;'></textarea>" +
      "				<p class='hint'><i class='icon-info' ></i>您可输入100个字符</p>" +
      "			</div>" +
      "		</li>" +
      "	</ul>" +
      "</form>";

    // 点击"发送请求"按钮要执行的回调函数
    var fn_submitCallback = function () {
      // 取出界面上form表单字段内容
      var saySomthingToHim = $.trim(
        $("#dialog-addfriendreq-form-sayhi-" + dialogId).val()
      );

      // 检查当前要添加的好友是否已经存在于列表中（存在当然就不能重复加好友了）
      // * 注：其实最严谨的方法是服务端判断（实时根据数据结果查询），但通过网络
      // * 与服务端交互因网速原因会影响体验，所以先行在客户端做一个理论上不太严
      // * 谨的判断，先行处理掉可能的重复也是合情合理的
      if (RosterProvider.isUserInRoster(friendUserUid)) {
        alert(friendUserNickName + " 已经是你的好友了，不需要再添加！");
        return;
      }

      // 最大好友数检查
      var localUserInfo = LocalUserInfo.getObj();
      if (!localUserInfo) {
        alert("本地用户信息数据不存在，请重新登陆后再试！");
        return;
      }
      var maxFriend = localUserInfo.maxFriend;
      if (maxFriend > 0) {
        // 不能超过最大好友数
        if (RosterProvider.size() >= maxFriend) {
          alert(
            "当前的交友规则允许你最多拥有" +
            maxFriend +
            "个好友，你无法再添加更多好友了！"
          );
          return;
        }
      }

      // 调用HTTP REST接口：“【接口1008-3-24】用户A发起的添加好友请求，接口返回值详细情况，详见接口文档或服务端代码。
      RBChatRestHelper.submitAddFriendRequestToServer(
        friendUserUid,
        saySomthingToHim,
        // 数据读取成功后的回调
        function (returnValue) {
          // 先关闭表单输入对话框
          that.closeDialog(dialogId);
          // 再显示一个发送成功提示
          //that.showAlertDialog(null, "请求发送成功，请等待对方处理！");
          RBChatToastHelper.showToast_OK("发送成功", null);
        },
        // 数据读取失败后的回调
        function (errorThrownStr) {
          alert("加友请求发送失败，请稍后再重试！");
        }
      );
    };

    // 显示对话框
    that.showDialog(
      "加为好友",
      "取消",
      "发送请求",
      bodyHTML,
      dialogId,
      null,
      fn_submitCallback,
      true,
      "min-width: 0px;",
      null,
      false,
      false
    );
  };

  /**
   * 显示"关于我们"。
   *
   * @returns {UIModule7}
   */
  UIModule7.prototype.showAboutDialog = function () {
    var that = this;
    // 对话框id，为了防止全局取id对象发生冲突，建议必须使用
    var dialogId = this.nextDialogId();

    //获取插件所有的名称
    function getPluginName() {
      var info = "";
      var plugins = navigator.plugins;
      if (plugins.length > 0) {
        for (var i = 0; i < navigator.plugins.length; i++) {
          info += navigator.plugins[i].name + ";";
        }
      }
      return info;
    }

    var browserInfo = "<dl>";
    var minwidth = "style='min-width: 80px;color: #999;'";
    browserInfo +=
      "<dd><span class='label' " +
      minwidth +
      ">浏览器信息：</span><span class='content'>" +
      RBChatUtils.getBrowserInfo() +
      "</span></dd>";
    browserInfo +=
      "<dd><span class='label' " +
      minwidth +
      ">Cookie支持：</span><span class='content'>" +
      navigator.cookieEnabled +
      "</span></dd>";
    browserInfo +=
      "<dd><span class='label' " +
      minwidth +
      ">运行平台：</span><span class='content'>" +
      navigator.platform +
      "</span></dd>";
    browserInfo +=
      "<dd><span class='label' " +
      minwidth +
      ">安装的插件：</span><span class='content'>" +
      getPluginName() +
      "</span></dd>";
    browserInfo +=
      "<dd><span class='label' " +
      minwidth +
      ">屏幕分辨率：</span><span class='content'>" +
      window.screen.width +
      "×" +
      window.screen.height +
      "</span></dd>";
    browserInfo +=
      "<dd><span class='label' " +
      minwidth +
      ">颜色位深：</span><span class='content'>" +
      window.screen.colorDepth +
      "bit</span></dd>";
    browserInfo += "</dl>";

    // 要显示于对话框中的form表单html内容
    var bodyHTML =
      "<div class='chat-user-info scrollbar-auto' style='position: relative;'>" +
      "	<div class='chat-user-info-headinfo'>" +
      "		<div class='avatar-wrapper' style='border-radius:12px;margin-right: 15px;'>" +
      "		<img src='images/main_alarms_sns_undefine_icon.png' style='border-radius:8px;'>" +
      "		</div>" +
      "		<div class='info'>" +
      "		<h4 style='max-width:320px;'>" +
      PRODUCT_NAME +
      "</h4>" +
      "		<a style='max-width: 320px;color: #999;' class='whatsup' >版本：" +
      PRODUCT_VER_NAME +
      "</a>" +
      "		</div>" +
      "		<div class='clear' style='clear: both;'></div>" +
      "	</div>" +
      browserInfo +
      "   <dl style='border-top: 1px solid #eeeeee;padding-top: 10px;'>" +
      "       <dd><span class='label' " +
      minwidth +
      ">版权所有：</span><span class='content'>© 2016-2020 <a href='http://www.52im.net/' target='_blank'>即时通讯网</a></span></dd>" +
      "   </dl>" +
      "</div>";

    // 显示对话框
    that.showDialog(
      "关于我们",
      "取消",
      "保存",
      bodyHTML,
      dialogId,
      null,
      null,
      false,
      null,
      null,
      false,
      false
    );
  };

  /**
   * 显示创建群组的对话框。
   */
  UIModule7.prototype.showCreateGroupDialog = function () {
    var dialog = RBChatGroupMemberDialogFactory(
      GroupMemberDialogUsed.USED_FOR_CREATE_GROUP,
      null,
      true
    );
    dialog.loadAndShow();
  };

  /**
   * 显示查看/管理群成员的对话框。
   */
  UIModule7.prototype.showViewOrMgrGroupMemberDialog = function (
    gid,
    isGroupOwner
  ) {
    var dialog = RBChatGroupMemberDialogFactory(
      GroupMemberDialogUsed.USED_FOR_VIEW_OR_MANAGER_MEMBERS,
      gid,
      isGroupOwner
    );
    dialog.loadAndShow();
  };

  /**
   * 显示邀请群成员的对话框。
   */
  UIModule7.prototype.showInviteGroupMemberDialog = function (
    gid,
    isGroupOwner
  ) {
    var dialog = RBChatGroupMemberDialogFactory(
      GroupMemberDialogUsed.USED_FOR_INVITE_MEMBERS,
      gid,
      isGroupOwner
    );
    dialog.loadAndShow();
  };

  /**
   * 显示转让群主的对话框。
   */
  UIModule7.prototype.showTrasferGroupDialog = function (gid, isGroupOwner) {
    var dialog = RBChatGroupMemberDialogFactory(
      GroupMemberDialogUsed.USED_FOR_TRANSFER,
      gid,
      isGroupOwner
    );
    dialog.loadAndShow();
  };

  //-------------------------------------------------------------
  /**
   * 显示群组名称编辑对话框。
   *
   * @param ge 群组信息（即GroupEntity对象
   * ，详见：http://docs.52im.net/extend/docs/api/rainbowchatserver4_pro/com/x52im/rainbowchat/http/logic/dto/GroupEntity.html）
   */
  UIModule7.prototype.showGroupNameEdit = function (ge) {
    if (!GroupsProvider.isGroupOwner(ge.g_owner_user_uid)) {
      RBChatDialogHelper.showAlertDialog_WARN("只有群主可以修改群名称!");
      return;
    }

    var that = this;
    // 读取个人信息
    var localUserInfoRee = LocalUserInfo.getObj();

    if (localUserInfoRee) {
      // 对话框id，为了防止全局取id对象发生冲突，建议必须使用
      var dialogId = this.nextDialogId();

      // 本地用户部分个人信息字段
      var localUserUid = localUserInfoRee.user_uid;
      var localUserNickname = localUserInfoRee.nickname;

      // 要显示于对话框中的form表单html内容
      var bodyHTML =
        "<form>" +
        "	<ul>" +
        "		<li>" +
        "		<div>" +
        "			<input id='dialog-groupinfo-form-edit-gname-" +
        dialogId +
        "' maxlength='30' class='text ember-text-field' type='text' value='" +
        ge.g_name +
        "' placeholder='请输入群名称' >" +
        "			<p class='hint'><i class='icon-info' ></i>群名称最多允许30个字符</p>" +
        "		</div>" +
        "		</li>" +
        "	</ul>" +
        "</form>";

      // 点击保存按钮要执行的回调函数
      var fn_submitCallback = function () {
        // 新的群名称
        var newGname = $.trim(
          $("#dialog-groupinfo-form-edit-gname-" + dialogId).val()
        );

        if (RBChatUtils.isStringEmpty(newGname)) {
          RBChatDialogHelper.showAlertDialog_INFO("只有群主可以修改群名称!");
          return;
        }

        // 修改后的内容跟修改前的不相等才需要提交哦
        if (ge.g_name == newGname) {
          // 关闭当前修改对话框
          that.closeDialog(dialogId);
          return;
        }

        // 如果内容没有改变，就不需要提交服务器了
        if (ge.g_name == newGname) {
          // 关闭当前修改对话框
          that.closeDialog(dialogId);
          return;
        }

        // 调用HTTP REST接口：“【接口1016-24-8】修改群名称”，具体参数和返回值，详见接口文档或服务端代码。
        RBChatRestHelper.submitGroupNameModifiyToServer(
          newGname,
          ge.g_id,
          localUserUid,
          localUserNickname,
          // 成功后的回调
          function (returnValue) {
            if (returnValue) {
              // 返回值为1 表示更新成功，否则失败（详见http rest 手册中的“【接口1016-24-8】”的返回值说明）
              if ("1" == returnValue) {
                //********** 关闭当前修改对话框并显示提示信息>
                that.closeDialog(dialogId);
                RBChatToastHelper.showToast_OK("修改成功", null);

                //********** 修改成功后，将数据更新到缓存中>
                // 刷新本地缓存
                ge.g_name = newGname;
                GroupsProvider.updateGroup(ge);

                //********** 刷新界面显示>
                // 更新群组列表中的群名称
                RBChatGroupsUI.updateGroupName(ge.g_id, newGname);
                // 更新首页“消息”上的群名称显示
                RBChatAlarmsUI.updateGroupName(ge.g_id, newGname);
                // 更新界面右边群基本信息显示区的群名称显示
                RBChatRightDetailUI.refreshGroupBaseInfo(ge.g_id, null);

                //********** 本地往聊天界面中显示一条群名被"我"修改的系统通知
                GChatDataHelper.addSystemInfo_groupNameChangedForLocalUser(
                  ge.g_id,
                  newGname
                );

                return;
              } else {
                RBChatDialogHelper.showAlertDialog_ERROR(
                  "修改失败",
                  "群名称修改失败，请稍后再试！"
                );
              }
            }
          },
          // 失败后的回调
          function (errorThrownStr) {
            RBChatDialogHelper.showAlertDialog_ERROR(
              "修改失败",
              "群名称修改失败，可能是网络故障，请稍后再试！"
            );
          }
        );
      };

      // 显示对话框
      that.showDialog(
        "修改群名称",
        "取消",
        "保存",
        bodyHTML,
        dialogId,
        null,
        fn_submitCallback,
        true,
        "min-width: 0px;",
        null,
        false,
        false
      );
    }
  };

  /**
   * 显示“我”的群组内昵称编辑对话框。
   *
   * @param ge 群组信息（即GroupEntity对象
   * ，详见：http://docs.52im.net/extend/docs/api/rainbowchatserver4_pro/com/x52im/rainbowchat/http/logic/dto/GroupEntity.html）
   */
  UIModule7.prototype.showGroupInnerNicknameEdit = function (ge) {
    var that = this;
    // 读取个人信息
    var localUserInfoRee = LocalUserInfo.getObj();

    if (localUserInfoRee) {
      // 对话框id，为了防止全局取id对象发生冲突，建议必须使用
      var dialogId = this.nextDialogId();

      // 本地用户部分个人信息字段
      var localUserUid = localUserInfoRee.user_uid;

      // 要显示于对话框中的form表单html内容
      var bodyHTML =
        "<form>" +
        "	<ul>" +
        "		<li>" +
        "		<div>" +
        "			<input id='dialog-groupinfo-form-edit-nicknameingroup-" +
        dialogId +
        "' maxlength='25' class='text ember-text-field' type='text' value='" +
        (ge.nickname_ingroup ? ge.nickname_ingroup : "") +
        "' placeholder='请输入您的昵称' >" +
        "			<p class='hint'><i class='icon-info' ></i>“我”的群内昵称最长可输入25个字符</p>" +
        "		</div>" +
        "		</li>" +
        "	</ul>" +
        "</form>";

      // 点击保存按钮要执行的回调函数
      var fn_submitCallback = function () {
        // 新的群内昵称
        var newNicknameInGroup = $.trim(
          $("#dialog-groupinfo-form-edit-nicknameingroup-" + dialogId).val()
        );

        // 修改后的内容跟修改前的不相等才需要提交哦
        if (!(ge.nickname_ingroup == newNicknameInGroup)) {
          // 调用HTTP REST接口：“【接口1016-24-9】修改"我"的群昵称”，具体参数和返回值，详见接口文档或服务端代码。
          RBChatRestHelper.submitGroupNickNameModifiyToServer(
            newNicknameInGroup,
            ge.g_id,
            localUserUid,
            // 成功后的回调
            function (returnValue) {
              if (returnValue) {
                // 返回值为1 表示更新成功，否则失败（详见http rest 手册中的“【接口1016-24-8】”的返回值说明）
                if ("1" == returnValue) {
                  //********** 关闭当前修改对话框并显示提示信息>
                  that.closeDialog(dialogId);
                  RBChatToastHelper.showToast_OK("修改成功", null);

                  //********** 修改成功后，将数据更新到缓存中>
                  // 刷新本地缓存
                  ge.nickname_ingroup = newNicknameInGroup;
                  GroupsProvider.updateGroup(ge);

                  //********** 刷新界面显示>
                  // 更新界面右边群基本信息显示区的群名称显示
                  RBChatRightDetailUI.refreshGroupBaseInfo(ge.g_id, null);

                  return;
                } else {
                  RBChatDialogHelper.showAlertDialog_ERROR(
                    "修改失败",
                    " “我”的群内昵称修改失败，请稍后再试！"
                  );
                }
              }
            },
            // 失败后的回调
            function (errorThrownStr) {
              RBChatDialogHelper.showAlertDialog_ERROR(
                "修改失败",
                " “我”的群内昵称修改失败，可能是网络故障，请稍后再试！"
              );
            }
          );
        } else {
          // 关闭当前修改对话框
          that.closeDialog(dialogId);
          return;
        }
      };

      // 显示对话框
      that.showDialog(
        "修改“我”的群昵称",
        "取消",
        "保存",
        bodyHTML,
        dialogId,
        null,
        fn_submitCallback,
        true,
        "min-width: 0px;",
        null,
        false,
        false
      );
    }
  };

  /**
   * 显示群公告编辑对话框。
   *
   * @param ge 群组信息（即GroupEntity对象
   * ，详见：http://docs.52im.net/extend/docs/api/rainbowchatserver4_pro/com/x52im/rainbowchat/http/logic/dto/GroupEntity.html）
   */
  UIModule7.prototype.showGroupNoticeEdit = function (ge) {
    var that = this;

    // 读取个人信息
    var localUserInfoRee = LocalUserInfo.getObj();

    // 群相关信息
    var g_owner_user_uid = ge.g_owner_user_uid;
    var g_notice_updateuid = ge.g_notice_updateuid;
    var g_notice_updatenick = ge.g_notice_updatenick;
    var g_notice_updatetime = ge.g_notice_updatetime;
    var g_notice = ge.g_notice;

    if (localUserInfoRee && ge) {
      // 对话框id，为了防止全局取id对象发生冲突，建议必须使用
      var dialogId = this.nextDialogId();

      var isGroupOwner = GroupsProvider.isGroupOwner(g_owner_user_uid);

      // 如果是普通群员且公告为空，则直接提示并不需要打开这个界面
      if (!isGroupOwner && RBChatUtils.isStringEmpty(g_notice)) {
        RBChatDialogHelper.showAlertDialog_INFO(
          "友情提示",
          " 只有群主可以编辑群公告!"
        );
        return;
      }

      // 是否显示公告编辑者的信息（true表示显示，否则不显示）
      var showEdOwnerInfo = true;
      // 公告修改人信息是空的，就不显示修改人信息的UI界面了
      if (RBChatUtils.isStringEmpty(g_notice_updateuid))
        showEdOwnerInfo = false;

      // 只有群主才可以编辑，否则只能查看
      var canEdit = isGroupOwner;

      var bodyHTML_head = null;
      if (showEdOwnerInfo) {
        bodyHTML_head =
          "<div class='chat-user-info-headinfo' >" +
          "	<div class='avatar-wrapper'>" +
          "		<img src='images/default_local_avatar.png'>" +
          "		<a target='_blank' href='" +
          RBChatUtils.getUserAvatarDownloadURL(g_notice_updateuid, true) +
          "'>" +
          "			<img src='" +
          RBChatUtils.getUserAvatarDownloadURL(g_notice_updateuid, true) +
          "'>" +
          "		</a>" +
          "	</div>" +
          "	<div class='info'>" +
          "		<h4><a id='dialog-editgroup-form-notice_updatenick-" +
          dialogId +
          "' title='" +
          g_notice_updatenick +
          "'>" +
          g_notice_updatenick +
          "</a></h4>" +
          "		<span style='color:#999' class='whatsup' title='最近编辑时间'>编辑于: " +
          g_notice_updatetime +
          "</span>" +
          "	</div>" +
          "	<img style='right: 20px;width: 18px;height: 18px;' class='sex' title='最近一次公告编辑者的信息。' src='images/groupchat_notice2.png'>" +
          "	<div class='clear' style='clear: both;'></div>" +
          "</div>";
      }

      var bodyHTML_content = "";
      // 只有群主才可以编辑，否则只能查看
      if (isGroupOwner) {
        bodyHTML_content =
          "<dl style='padding: 5px 0px 1px 0px;'>" +
          "	<form>" +
          "		<ul>" +
          "			<li>" +
          "				<div>" +
          "					<textarea id='dialog-editgroup-form-notice-" +
          dialogId +
          "' maxlength='500' class='ember-text-area' style='width: 380px;min-height: 160px;' placeholder='您可在此输入公告内容，请勿涉及非法信息哦 ...'>" +
          g_notice +
          "</textarea>" +
          "					<p class='hint'><i class='icon-info'></i>公告内容最多可输入500个字符</p>" +
          "				</div>" +
          "			</li>" +
          "		</ul>" +
          "	</form>" +
          "</dl>";
      } else {
        bodyHTML_content =
          "<dl>" +
          "	<dd>" +
          "		<span style='max-width: 340px;min-height: 120px;' class='content'>" +
          g_notice +
          "</span>" +
          "	</dd>" +
          "</dl>";
      }

      // 组合成对话框中要显示的完整HTML内容
      var bodyHTML =
        "<div class='chat-user-info scrollbar-auto' style='position: relative;min-width: 380px;'>" +
        (bodyHTML_head ? bodyHTML_head : "") +
        bodyHTML_content +
        "</div>";

      // 点击保存按钮要执行的回调函数
      var fn_submitCallback = function () {
        //that.closeDialog(dialogId);

        // 新的公告内容
        var newGroupNotice = $.trim(
          $("#dialog-editgroup-form-notice-" + dialogId).val()
        );

        // 修改后的内容跟修改前的不相等才需要提交哦
        if (!(g_notice == newGroupNotice)) {
          // 调用HTTP REST接口：“【接口1016-24-22】修改群公告”，具体参数和返回值，详见接口文档或服务端代码。
          RBChatRestHelper.submitGroupNoticeModifiyToServer(
            newGroupNotice,
            localUserInfoRee.user_uid,
            ge.g_id,
            // 成功后的回调
            function (returnValue) {
              if (returnValue) {
                // 返回值为1 表示更新成功，否则失败（详见http rest 手册中的“【接口1016-24-22】”的返回值说明）
                if ("1" == returnValue) {
                  //********** 关闭当前修改对话框并显示提示信息>
                  that.closeDialog(dialogId);
                  //RBChatToastHelper.showToast_OK('修改成功', null);

                  //********** 修改成功后，将数据更新到缓存中>
                  ge.g_notice = newGroupNotice;
                  // 以下3个字段其实应该是从服务端取过来，但实际上本次就是群主本人修改的，所以完全没必要再浪费服务器的查询，直接本地更新即可（反正只是用于UI显示而已）
                  ge.g_notice_updateuid = localUserInfoRee.user_uid;
                  ge.g_notice_updatenick = localUserInfoRee.nickname;
                  ge.g_notice_updatetime = RBChatUtils.formatDate(
                    new Date(),
                    "yyyy-MM-dd hh:mm"
                  );
                  // 刷新到本地内存缓存
                  GroupsProvider.updateGroup(ge);

                  //********** 刷新显示>
                  // 更新界面右边群基本信息显示区的群名称显示
                  RBChatRightDetailUI.refreshGroupBaseInfo(ge.g_id, null);

                  //********** 本次修改完成后，确认是否自动向所有群员发出新公告，同时回到聊天界面>
                  if (newGroupNotice) {
                    var confirmDialogId = RBChatDialogHelper.nextDialogId();
                    // 确认确认对话框
                    RBChatDialogHelper.showConfrimDialog(
                      "通知确认",
                      "确认",
                      "该公告已修改成功，是否通知全部群成员？",
                      confirmDialogId,
                      function () {
                        var noticeUpdateMsg =
                          "@所有人\n" +
                          "【群公告】" +
                          RBChatUtils.beautySubstring(
                            newGroupNotice,
                            200,
                            false
                          );

                        //// 将可能的回车字符替换成html里的还行标签，提升体验
                        //noticeUpdateMsg = noticeUpdateMsg.replace(/\n/g,"<br>");

                        // 向群内所有人发送此次公告内容
                        RBChatChattingContentPaneUI.doSendMessageImpl(
                          noticeUpdateMsg,
                          MsgType.TYPE_TEXT,
                          function () {
                            // 关闭当前的确认对话框
                            RBChatDialogHelper.closeDialog(confirmDialogId);
                          }
                        );
                      }
                    );
                  }

                  return;
                }
                // 返回值为2 修改人已不是群主，本次修改失败！
                else if ("2" == returnValue) {
                  RBChatDialogHelper.showAlertDialog_WARN(
                    "修改失败",
                    " 您已不是群主，本次修改失败！"
                  );
                  return;
                } else {
                  RBChatDialogHelper.showAlertDialog_ERROR(
                    "修改失败",
                    "群公告修改失败，请稍后再试！"
                  );
                }
              }
            },
            // 失败后的回调
            function (errorThrownStr) {
              RBChatDialogHelper.showAlertDialog_ERROR(
                "修改失败",
                " 群公告修改失败，可能是网络故障，请稍后再试！"
              );
            }
          );
        } else {
          // 关闭当前修改对话框
          that.closeDialog(dialogId);
          return;
        }
      };

      // 显示对话框
      that.showDialog(
        "群公告（仅群主可编辑）",
        "取消",
        "保存",
        bodyHTML,
        dialogId,
        null,
        fn_submitCallback,
        isGroupOwner,
        null,
        null,
        false,
        false
      );

      // 为编辑者昵称添加点击事件（点击查看编辑者的个人信息）
      if (showEdOwnerInfo) {
        $("#dialog-editgroup-form-notice_updatenick-" + dialogId).click(
          function (event) {
            RBChatDialogHelper.showUserInfoFromServer(
              false,
              null,
              g_notice_updateuid,
              null
            );
          }
        );
      }
    }
  };

  //## HTML5跨域文件上传组件Uoloadifive的初始化 START --------------------------------
  /**
   * 初始化HTML5文件上传组件（用于本地用户头像的上传功能）。
   * uploadifive的官方API文档地址：http://www.uploadify.com/documentation/
   *
   * @param $destSendBtnObj 头像上传按钮组件
   * @param $avatarObj 头像图片的img对象
   * @see RBChatDialoagHelper.showUserInfo(ree)
   */
  UIModule7.prototype.initLocalAvatarFileUplodifive5 = function (
    $destSendBtnObj,
    $avatarObj
  ) {
    var that = this;
    var logTag = "头像图片";

    // “上传中”提示信息Toast id
    var loadingToastID = null; //RBChatToastHelper.nextToastId();

    $destSendBtnObj.uploadifive({
      // 文件上传的后台处理URL（因uplodifive很难通过form传递参数，只能放以到URL里传过去了。不同于APP端，因Web浏览器不能计算出
      //      MD5码，所以fileName参数就不传了，文件到了服务端后由服务端去计算出MD5文件名（方便存储）就是了）
      uploadScript:
        RBChatConfig.WEB_FILE_UPLOAD_CONTROLLER_URL_ROOT +
        // 根据服务端的约定，业务类型为：0-图片上传、1-普通文件上传、2-本地用户头像文件上传
        "?action=2&user_uid=" +
        IMSDK.getLoginInfo().loginUserId,
      //按钮显示的文字
      buttonText: "",
      //显示的高度和宽度，默认 height 30；width 120
      height: 19,
      width: 19,
      //在浏览窗口底部的文件类型下拉菜单中显示的文本
      fileTypeDesc: "支持的文件格式：",
      //允许上传的文件后缀
      fileType: "image/png,image/jpg,image/jpeg", // 详见：http://www.uploadify.com/documentation/uploadifive/filetype/
      //上传文件页面中，你想要用来作为文件队列的元素的id, 默认为false  自动生成,  不带#
      //'queueID': 'fileQueue',
      //上传文件的大小限制
      fileSizeLimit: RBChatConfig.UPLOAD_AVATAR_IMAGE_DATA_MAX_LENGTH,
      //上传数量
      queueSizeLimit: 1000,
      //选择文件后自动上传
      auto: true,
      //设置为true将允许多文件上传
      multi: false,
      // 返回一个错误，选择文件的时候触发
      onError: function (errorType, file) {
        RBChatUtils.logToConsole(
          "【" +
          logTag +
          "上传】>>>>>>>. 文件上传出错了，errorCode=" +
          errorType
        );

        var errorMsg = "NA";
        // Get the error message
        switch (errorType) {
          case "404_FILE_NOT_FOUND":
            errorMsg = "404 Error";
            break;
          case "403_FORBIDDEN":
            errorMsg = "403 Forbidden";
            break;
          case "FORBIDDEN_FILE_TYPE":
            errorMsg = "Forbidden File Type";
            break;
          case "FILE_SIZE_LIMIT_EXCEEDED":
            errorMsg =
              "您要上传的" +
              logTag +
              '太大了（<strong><font color="#f00">最大允许 ' +
              RBChatConfig.UPLOAD_AVATAR_IMAGE_DATA_MAX_LENGTH +
              "</font></strong>），本次上传已被取消！";
            break;
          default:
            errorMsg = "Unknown Error";
            break;
        }

        // 关闭文件上传提示UI的显示（之所有用延迟关闭，是因为uploadifive控件的设计时，onError调用后，会接着调用onUpload函数，
        // 这样的话，就会导致错误提示显示完成后，UI上确还显示着文件正在上传的信息，这就不合适了！）
        setTimeout(function () {
          // 先关闭toast
          RBChatToastHelper.closeToast(loadingToastID);
        }, 30);

        // 再显示错误提示对话框
        RBChatDialogHelper.showAlertDialog_WARN(
          "上传出错",
          logTag + "上传出错，" + errorMsg
        );
      },
      onUpload: function (file) {
        RBChatUtils.logToConsole(
          "【" + logTag + "上传】>>>>>>> onUploadStart,file=" + file
        );

        // 显示toast提示
        loadingToastID = RBChatToastHelper.showToast_Loading("头像上传中..");
      },
      //检测HTML5失败调用
      onFallback: function () {
        RBChatDialogHelper.showAlertDialog_INFO(
          "友情提示",
          "您的浏览器不支持HTML5, 无法实现" + logTag + "上传！"
        );
      },
      //上传成功后执行
      onUploadComplete: function (file, data) {
        // 必须要加这一条，不然下次上传会提示上次的未完成，不能再上传（数量限制），这
        // 可能中uplodifive的bug，之前swf版本本方法中是不需要单独处理的！！
        $destSendBtnObj.uploadifive("clearQueue");

        // 服务端在文件上传完成后返回的JSON对象，请务必与服务端的文件上传接口中返回的参数保持一致（详见服务端：FileUploader4Web.java）！
        var objFromServer = JSON.parse(data);
        RBChatUtils.logToConsole(
          "【" +
          logTag +
          "上传】 文件上传成功，服务端返回的data.fileNameMD5=" +
          objFromServer.fileNameMD5
        );

        // 关闭toast显示
        RBChatToastHelper.closeToast(loadingToastID);

        // 服务端返回的上传完成的用户头像文件名
        var avatarFileName = objFromServer.fileNameMD5;

        // 将新头像文件名更新到本地用户信息缓存中（虽然暂时这
        // 个文件名字段没有用到，但为了保持数据一致性，还是顺利更新了吧）
        var localUserInfo = LocalUserInfo.getObj();
        localUserInfo.userAvatarFileName = avatarFileName;
        // isconsole && console.log("--3---localUserInfoRee", localUserInfoRee);
        LocalUserInfo.update(localUserInfo);

        // 刷新主界面窗口左上方UI上的头像图片显示
        RBChatLocalUserUI.refreshAvatarImage();

        // 刷新当前用户信息对话框上的头像图片显示
        if ($avatarObj)
          $avatarObj.attr(
            "src",
            RBChatUtils.getUserAvatarDownloadURL(localUserInfo.user_uid, true)
          );
      },
      onUploadFile: function (file) {
        RBChatUtils.logToConsole(
          "【" +
          logTag +
          "上传】onUploadFile> The file " +
          file.name +
          " finished processing."
        );
      }
    });
  };

  /**
   * 显示聊天“位置”消息的地图选择对话框。
   */
  UIModule7.prototype.showLocationSelectDialog = function () {
    var dialog = RBChatMsgLocationDialogFactory(true, null);
    dialog.showWithDialog();
  };

  /**
   * 显示聊天“位置”消息的地图查看对话框。
   *
   * @param locationMeta 表示要查看的位置点信
   *            息（见：rhcgat_cache.js文件中的Factory.prototype.createChatMsgEntity_COME_LOCATON()方法）
   */
  UIModule7.prototype.showLocationViewDialog = function (
    thLocationTitle,
    thLocationContent,
    thLongitude,
    thLatitude
  ) {
    var locationMeta = {
      /** 位置主描述 */
      locationTitle: thLocationTitle,
      /** 位置详细描述 */
      locationContent: thLocationContent,
      /** 经度 */
      longitude: thLongitude,
      /** 纬度 */
      latitude: thLatitude,
      /** 地图预览图缓存文件名（此字段目前仅用于app产品中，对于web产品而言暂作保留字段，未实际使用之） */
      prewviewImgFileName: null
    };

    var dialog = RBChatMsgLocationDialogFactory(false, locationMeta);
    dialog.showWithDialog();
  };

  /**
   * 显示用户列表选择对话框。
   */
  UIModule7.prototype.showUserChooserDialog = function (
    usedForForInit,
    chatTypeForInit,
    toIdForInit
  ) {
    var dialog = RBChatUserChooserDialogFactory(
      usedForForInit,
      chatTypeForInit,
      toIdForInit
    );
    dialog.loadAndShow();
  };

  return new UIModule7();
})();

/**
 * Toast UI组件全局辅助对象。
 */
var RBChatToastHelper = (function () {
  // 构造器（相当于java里的构造方法）
  var UIModule8 = function (argument) { };

  /**
   * 返回一个Toast ID号（id的作用是防止id冲突）。
   *
   * @returns {number}
   */
  UIModule8.prototype.nextToastId = function () {
    // 用时间戳作为id号，简单实用
    return RBChatUtils.getCurrentUTCTimestamp();
  };

  /**
   * 关闭指定id的Toast。
   *
   * @param toastId
   */
  UIModule8.prototype.closeToast = function (toastId) {
    $("#toast-" + toastId).remove();
  };

  /**
   * 显示一个Toast的通用方法。
   *
   * @param bodyHTML 要显示的toast内容
   * @param toastId toast id，建议唯一，防止id冲突
   * @param delayTimeToClose 当本参数大于0于表示在delayTimeToClose毫秒后自动关闭，否则不自动关闭
   * @param fn_callbackAfterClose 非必须参数：表示当本toast在自动延迟关闭后被调用的回调
   * @returns {*}
   */
  UIModule8.prototype.showToast = function (
    bodyHTML,
    toastId,
    delayTimeToClose,
    fn_callbackAfterDelayClose
  ) {
    var that = this;

    var html =
      "<div id='toast-" +
      toastId +
      "'>" +
      "    <div class='weui-mask'></div>" +
      "    <div class='weui-toast'>" +
      (bodyHTML ? bodyHTML : "") +
      "    </div>" +
      "</div>";

    // 添加到body元素内
    $("body").append(html);

    // 延时关闭
    if (delayTimeToClose > 0) {
      setTimeout(function () {
        // 关闭本toast
        that.closeToast(toastId);
        // 关闭本toast后的额外回调
        if (fn_callbackAfterDelayClose) {
          fn_callbackAfterDelayClose();
        }
      }, delayTimeToClose);
    }

    return toastId;
  };

  UIModule8.prototype.showToast_Loading = function (content) {
    var toastId = this.nextToastId();

    // 要显示于Toast中的html内容
    var bodyHTML =
      "        <i class='weui-loading weui-icon_toast'></i>" +
      "        <p class='weui-toast__content'>" +
      (content ? content : "数据加载中") +
      "</p>";

    return this.showToast(bodyHTML, toastId, 0);
  };

  /**
   * 显示一个仿微信的OK样式的Toast。
   *
   * @param content 要显示的内容，空参数则自动使用默认值
   * @param fn_callbackAfterClose 非必须参数：表示当本toast在自动延迟关闭后被调用的回调，不需要请传null
   * @returns {*}
   */
  UIModule8.prototype.showToast_OK = function (
    content,
    fn_callbackAfterDelayClose
  ) {
    var toastId = this.nextToastId();

    // 要显示于Toast中的html内容
    var bodyHTML =
      "        <i class='weui-icon-success-no-circle weui-icon_toast'></i>" +
      "        <p class='weui-toast__content'>" +
      (content ? content : "已完成") +
      "</p>";

    return this.showToast(bodyHTML, toastId, 3000, fn_callbackAfterDelayClose);
  };

  /**
   * 显示一个仿微信的INFO样式的Toast。
   *
   * @param content 要显示的内容，空参数则自动使用默认值
   * @param fn_callbackAfterClose 非必须参数：表示当本toast在自动延迟关闭后被调用的回调，不需要请传null
   * @returns {*}
   */
  UIModule8.prototype.showToast_INFO = function (
    content,
    fn_callbackAfterDelayClose
  ) {
    var toastId = this.nextToastId();

    // 要显示于Toast中的html内容
    var bodyHTML =
      "        <i class='weui-icon-info weui-icon_toast'></i>" +
      "        <p class='weui-toast__content'>" +
      content +
      "</p>";

    return this.showToast(bodyHTML, toastId, 3000, fn_callbackAfterDelayClose);
  };

  /**
   * 显示一个仿微信的WARN样式的Toast。
   *
   * @param content 要显示的内容，空参数则自动使用默认值
   * @param fn_callbackAfterClose 非必须参数：表示当本toast在自动延迟关闭后被调用的回调，不需要请传null
   * @returns {*}
   */
  UIModule8.prototype.showToast_WARN = function (
    content,
    fn_callbackAfterDelayClose
  ) {
    var toastId = this.nextToastId();

    // 要显示于Toast中的html内容
    var bodyHTML =
      "        <i class='weui-icon-warn weui-icon_toast'></i>" +
      "        <p class='weui-toast__content'>" +
      content +
      "</p>";

    return this.showToast(bodyHTML, toastId, 3000, fn_callbackAfterDelayClose);
  };

  /**
   * 显示一个仿微信的ERROR样式的Toast。
   *
   * @param content 要显示的内容，空参数则自动使用默认值
   * @param fn_callbackAfterClose 非必须参数：表示当本toast在自动延迟关闭后被调用的回调，不需要请传null
   * @returns {*}
   */
  UIModule8.prototype.showToast_ERROR = function (
    content,
    fn_callbackAfterDelayClose
  ) {
    var toastId = this.nextToastId();

    // 要显示于Toast中的html内容
    var bodyHTML =
      "        <i class='weui-icon-error weui-icon_toast'></i>" +
      "        <p class='weui-toast__content'>" +
      content +
      "</p>";

    return this.showToast(bodyHTML, toastId, 3000, fn_callbackAfterDelayClose);
  };

  return new UIModule8();
})();

/**
 * 显示群组成员列表对话框的工厂函数（调用本函数将新建并返回一个群组成员显示对话框的新对象）.
 *
 * 【RBChatGroupMemberDialogFactory的代码设计模式和思路说明】：
 *  - 1）RBChatGroupMemberDialogFactory相当于一个函数，此函数的目的是返回一个新的 RBChatGroupMemberDialog
 *      对象，而RBChatGroupMemberDialog 对象才是对话框逻辑的封装实现者。
 *  - 2）调用RBChatGroupMemberDialogFactory时，只需要像普通的JS函数一样调用即可，而且它的返回值每次都是一个新
 *      的RBChatGroupMemberDialog对象。
 *  - 3）RBChatGroupMemberDialogFactory作为函数套在RBChatGroupMemberDialog的外面，只是为了更好地进行代码封
 *      装，而不至于让RBChatGroupMemberDialog类的代码显的分散和杂乱而已。
 *
 * @param usedFor 用途，详见：rbchat_config.js中的GroupMemberDialogUsed对象
 * @param gid 群组id号
 * @param isGroupOwner 是否是该群的群主，true表示是群主，否则不是
 * @returns {*} RBChatGroupMemberDialog对象
 */

RBChatGroupMemberDialogFactory = function (usedFor, gid, isGroupOwner) {
  // 构造器（相当于java里的构造方法）
  var RBChatGroupMemberDialog = function (a1, a2, a3) {
    /** 调用者传进来的参数：本界面的用途 */
    this.usedForForInit = a1;
    /** 调用者传进来的参数：本参数在 {@link #usedForForInit}==USED_FOR_CREATE_GROUP 时无意义 */
    this.gidForInit = a2;
    /** 调用者传进来的参数：打开本界面的是否是本群群主 */
    this.isGroupOwnerForInit = a3;

    RBChatUtils.logToConsole(
      "【群成员查看】调用者传进来的参数：usedForForInit=" +
      this.usedForForInit +
      ", gidForInit=" +
      this.gidForInit +
      ", isGroupOwnerForInit=" +
      this.isGroupOwnerForInit
    );

    // 是否显示选择框
    this.showCheckBox = true;
    // 是否支持单选
    this.singleSelection = false;
    // 对话框标题内容
    this.title = "";
    // 无列表数据时要显示的文本信息
    this.descForNoData = "";
    // 是否显示“确认”按钮
    this.isOKBtnShow = true;

    if (this.usedForForInit == GroupMemberDialogUsed.USED_FOR_CREATE_GROUP) {
      this.title = "创建群组";
      this.showCheckBox = true;
      this.descForNoData =
        "<span>暂无更多数据</span><br><span>请回到主界面添加更多好友</span>";
    } else if (
      this.usedForForInit ==
      GroupMemberDialogUsed.USED_FOR_VIEW_OR_MANAGER_MEMBERS
    ) {
      // 普通群员（只能查看群组成员）
      if (!this.isGroupOwnerForInit) {
        this.title = "查看群员";
        this.isOKBtnShow = false;
        this.showCheckBox = false;
        this.descForNoData = "<span>暂无群组成员数据</span>";
      }
      // 群主（可以删除群员）
      else {
        this.title = "管理群员";
        this.isOKBtnShow = true;
        this.showCheckBox = true;
        this.descForNoData = "<span>暂无群组成员数据</span>";
      }
    } else if (
      this.usedForForInit == GroupMemberDialogUsed.USED_FOR_INVITE_MEMBERS
    ) {
      this.title = "邀请入群";
      this.descForNoData =
        "<span>暂无更多好友</span><br><span>请回到主界面添加更多好</span>";
    } else if (this.usedForForInit == GroupMemberDialogUsed.USED_FOR_TRANSFER) {
      this.title = "选择新群主";
      this.singleSelection = true;
      this.descForNoData = "<span>暂无更多好友供选择</span>";
    }
  };

  /**
   * 根据不同的场景功能，决定对话框里的数据、ui显示及后绪的功能逻辑。
   *
   *
   * @see #showWithDialog()
   */
  RBChatGroupMemberDialog.prototype.loadAndShow = function () {
    var that = this;

    // 准备创建群数据（直接取我的本地好友列表即可）
    if (this.usedForForInit == GroupMemberDialogUsed.USED_FOR_CREATE_GROUP) {
      var memberList = new Array();

      // 我的好友列表数据（RosterElementEntity数组）
      // RosterElementEntity对象详见：http://docs.52im.net/extend/docs/api/rainbowchatserver4_pro/com/x52im/rainbowchat/http/logic/dto/RosterElementEntity.html

      //  所有好友id列表
      var myRoster = RosterProvider.getRosterData();

      if (!myRoster.length) {
        var newRoster = localStorage.getItem("gids");
        myRoster = newRoster;
      }
      // isconsole && console.log("myRoster", myRoster);

      //   选择多个指定好友id--等待建群--------------
      if (myRoster && myRoster.length > 0) {
        //for (RosterElementEntity ree : myRoster.getDataList())
        for (var i = 0; i < myRoster.length; i++) {
          // RosterElementEntity对象
          var ree = myRoster[i];

          // 构造一个新的 GroupMemberEntity 对象
          var m = this.constructFromRosterElement(ree);
          if (m) memberList.push(m);
        }
      }

      this.showWithDialog(memberList);
      //---------------end----------------------
    }
    // 显示查看群成员数据
    else if (
      this.usedForForInit ==
      GroupMemberDialogUsed.USED_FOR_VIEW_OR_MANAGER_MEMBERS
    ) {
      // 调用HTTP REST接口：“【接口1016-25-9】查询群成员列表的接口”，具体参数和返回值，详见接口文档或服务端代码。
      RBChatRestHelper.submitGetGroupMembersListFromServer(
        this.gidForInit,
        // 成功后的回调
        function (returnValue) {
          if (returnValue) {
            // 服务端返回的是ArrayList<GroupMemberEntity>对象数组
            var reqsList = JSON.parse(returnValue);
            // 如果返回数据不为空
            if (reqsList) {
              that.showWithDialog(reqsList);
            }
          } else {
            RBChatUtils.logToConsole_WARN(
              "群成员列表数据获取完成，但returnValue为空！"
            );
          }
        },
        // 失败后的回调
        function (errorThrownStr) {
          RBChatDialogHelper.showAlertDialog_WARN(
            "加载失败",
            "群成员列表数据获取失败了，可能是网络故障，请稍后再试！"
          );
        }
      );
    }
    // 显示邀请入群数据（可以被邀请的人条件是：“是我的好友” && “还没加入该群”）
    else if (
      this.usedForForInit == GroupMemberDialogUsed.USED_FOR_INVITE_MEMBERS
    ) {
      // 调用HTTP REST接口：“【接口1016-25-9】查询群成员列表的接口”，具体参数和返回值，详见接口文档或服务端代码。
      RBChatRestHelper.submitGetGroupMembersListFromServer(
        this.gidForInit,
        // 成功后的回调
        function (returnValue) {
          if (returnValue) {
            // 服务端返回的是当前群成员列表（即ArrayList<GroupMemberEntity>对象数组）
            var currentGroupMembers = JSON.parse(returnValue);
            // 如果返回数据不为空
            if (currentGroupMembers) {
              // 可以被邀请的好友(GroupMemberEntity数组)
              var willBeInvite = new Array();

              // 我的当前好友列表（RosterElementEntity数组）
              var myRoster = RosterProvider.getRosterData();

              // 遍历我的好友列表，如果该好友不当前群成员列表里，就表示可以被邀请入群
              // 代码逻辑：以下代码就是为了将我的好友列表中去掉已经加入了此群的人，余下的人就是本次可以被邀请进入本群的人了
              for (var j = 0; j < myRoster.length; j++) {
                // 好友信息（RosterElementEntity对象）
                var friend = myRoster[j];

                // 看该好友是否已经存在成员列表里
                for (var i = 0; i < currentGroupMembers.length; i++) {
                  // GroupMemberEntity对象
                  var member = currentGroupMembers[i];

                  // 是否已在存在？
                  var isMatched = friend.user_uid == member.user_uid;
                  // 已经存在（直接跳出本次的成员列表匹配循环，接着开始上一层循环——即看下一个好友是否在列表里）
                  if (isMatched) {
                    RBChatUtils.logToConsole_DEBUG(
                      "【筛选群聊被邀请人】[i=" +
                      i +
                      "]A正在匹配friend.getUser_uid()=" +
                      friend.user_uid +
                      "，member.getUser_uid()=" +
                      member.user_uid +
                      "， 匹配了吗？" +
                      isMatched
                    );
                    break;
                  }
                  // 还不存在列表里
                  else {
                    RBChatUtils.logToConsole_DEBUG(
                      "【筛选群聊被邀请人】[i=" +
                      i +
                      "]B正在匹配friend.getUser_uid()=" +
                      friend.user_uid +
                      "，member.getUser_uid()=" +
                      member.user_uid +
                      "， 匹配了吗？" +
                      isMatched
                    );

                    // 已经查找到了成员列表的最后一个还没有匹配上：那这个好友肯定就不在成员列表里（就是我们要找的）
                    if (i == currentGroupMembers.length - 1) {
                      // 将此好友加入我的可以被邀请数据集合中（构建完成的GroupMemberEntity对象）
                      var m = that.constructFromRosterElement(friend);
                      if (m) {
                        willBeInvite.push(m);
                      }
                    }
                  }
                }
              }

              // UI上显示出来
              that.showWithDialog(willBeInvite);
            }
          } else {
            RBChatUtils.logToConsole_WARN(
              "原群成员数据获取完成，但returnValue为空！"
            );
          }
        },
        // 失败后的回调
        function (errorThrownStr) {
          RBChatDialogHelper.showAlertDialog_WARN(
            "数据加载失败",
            "原群成员列表数据获取失败，可能是网络故障，请稍后再试！"
          );
        }
      );
    }
    // 转让群（群主可以转让给本群内除已之外的其他人）
    else if (this.usedForForInit == GroupMemberDialogUsed.USED_FOR_TRANSFER) {
      // 调用HTTP REST接口：“【接口1016-25-9】查询群成员列表的接口”，具体参数和返回值，详见接口文档或服务端代码。
      RBChatRestHelper.submitGetGroupMembersListFromServer(
        this.gidForInit,
        // 成功后的回调
        function (returnValue) {
          if (returnValue) {
            // 服务端返回的是ArrayList<GroupMemberEntity>对象数组
            var groupMembers = JSON.parse(returnValue);
            // 如果返回数据不为空
            if (groupMembers && groupMembers.length > 0) {
              // 本地用户uid
              var localUserUid = LocalUserInfo.getUid();
              if (localUserUid) {
                // 以下代码用来找到"我"在群成员列表中的索引
                var indexOfMe = -1;
                for (var i = 0; i < groupMembers.length; i++) {
                  var groupMembersUid = groupMembers[i].user_uid;
                  if (localUserUid == groupMembersUid) {
                    indexOfMe = i;
                    break;
                  }
                }

                // 将"我"从群成员列表数据集合中删除
                if (indexOfMe != -1) groupMembers.splice(indexOfMe, 1);
              }

              // UI界面上显示出来
              that.showWithDialog(groupMembers);
            } else {
              RBChatDialogHelper.showAlertDialog_WARN(
                "无法转让",
                "群内成员不足，没有可供选择的转让对象！"
              );
            }
          } else {
            RBChatUtils.logToConsole_WARN(
              "拉取群成员数据完成，但returnValue为空！"
            );
          }
        },
        // 失败后的回调
        function (errorThrownStr) {
          RBChatDialogHelper.showAlertDialog_WARN(
            "加载失败",
            "拉取群成员列表数据失败了，可能是网络故障，请稍后再试！"
          );
        }
      );
    }
  };

  /**
   * 将准备好的列表数据在UI上显示出来，并自动根据业务类型显示相应的功能等。
   *
   * @param groupMemberEntitys 列表数据列表（即GroupMemberEntity对象数组）
   */
  RBChatGroupMemberDialog.prototype.showWithDialog = function (
    groupMemberEntitys
  ) {
    var that = this;

    if (groupMemberEntitys && groupMemberEntitys.length > 0) {
      RBChatUtils.logToConsole(
        "【RBChatGroupMemberDialog.show】成员列表数据行数：" +
        groupMemberEntitys.length
      );

      // 构建所有item的html
      var itemsHTML = "";
      // 是否有item行
      var isHasItems = groupMemberEntitys.length > 0;

      // 用数据构建成员列表的html
      for (var i = 0; i < groupMemberEntitys.length; i++) {
        // 每一个元数据，都是一个完整的GroupMemberEntity对象（详见【接口1016-25-9】接口文档或服务端代码）
        // GroupMemberEntity对象详见：http://docs.52im.net/extend/docs/api/rainbowchatserver4_pro/com/x52im/rainbowchat/http/logic/dto/GroupMemberEntity.html
        var entityData = groupMemberEntitys[i];

        // 用户id
        var user_uid = entityData.user_uid;
        // 本群昵称
        var nickname_ingroup = entityData.nickname_ingroup;
        // 用户昵称
        var nickname = entityData.nickname;
        // 本字段仅用于客户端UI界面使用，与服务端无关。表示UI界面上的选中情况。
        var selected = entityData.selected;

        RBChatUtils.logToConsole(
          "》》》》》该行成员数据为：" +
          entityData +
          ", " +
          JSON.stringify(entityData)
        );

        // true表示item里将显示checkbox，否则不显示
        var itemShowCheckBox = false;
        // true表示item里将显示“群主”标签，否则不显示
        var itemShowOwnerFlag = false;
        // true表示item里将显示“我”标签，否则不显示
        var itemShowMeFlag = false;

        // 是否显示选择框
        if (this.showCheckBox) {
          // 在删除群员的模下，群主不能删除自已！
          if (this.isGroupOwnerCanNotDeleteHimself(user_uid))
            itemShowCheckBox = false;
          else itemShowCheckBox = true;
        } else {
          itemShowCheckBox = false;
        }

        // 该群对应的群信息（即GroupEntity对象）
        var ge = GroupsProvider.getGroupInfoByGid(this.gidForInit);
        // 如果当前行是群主，则显示群主标签
        if (ge && entityData.user_uid == ge.g_owner_user_uid)
          itemShowOwnerFlag = true;
        else itemShowOwnerFlag = false;

        // 如果是“我”则显示“我”标签
        itemShowMeFlag = this.isMyself(user_uid) ? true : false;

        // 将每一个item的html拼接起来
        itemsHTML +=
          "<li style='cursor: pointer;' id='im-group-member_li_" +
          user_uid +
          "' srcuid='" +
          user_uid +
          "' dataindex='" +
          i +
          "' isselected='" +
          (selected ? "1" : "0") +
          "'>" +
          "	<div>" +
          "		<div class='avatar-source human'>" +
          "			<img id='im-group-member_li_avartarimg_" +
          user_uid +
          "' srcuid='" +
          user_uid +
          "' style='z-index: 99;' src='" +
          RBChatUtils.getUserAvatarDownloadURL(user_uid, true) +
          "'>" +
          "		</div>" +
          "		<div class='info'>" +
          "			<h4><span id='im-group-member_li_nickname_" +
          user_uid +
          "' class='msg_title'>" +
          GroupsProvider.getMickNameInGroup(nickname, nickname_ingroup) +
          "</span></h4>" +
          "			<p>" +
          "				<span>ID: " +
          user_uid +
          "</span>" +
          (itemShowOwnerFlag
            ? "				<span class='group_owner_flag' title='我是群主！'>群主</span>"
            : "") +
          (itemShowMeFlag
            ? "				<span class='group_me' title='我自已！'>我</span>"
            : "") +
          "			</p>" +
          (itemShowCheckBox
            ? "			<i id='im-group-member_li_checkbox_" +
            user_uid +
            "' class='" +
            (selected ? "weui-icon-success" : "weui-icon-circle") +
            "'></i>"
            : "") +
          "		</div>" +
          "	</div>" +
          "</li>";
      }

      // 将拼接好的html整好到即将到放dialog中的body的html中
      var bodyHTML =
        "<div id='im-group-member-list-wrapper' class='kchat-im-panel-userlist'>" +
        "	<div>" +
        "		<div class='kchat-talk-list-group'>" +
        //			<!-- 当列表数据为空时要显示的提示信息 -->
        "		<div id='im-group-member-list-empty' class='kchat-talk-list-empty' " +
        (isHasItems ? "style='display: none;'>" : "") +
        ">" +
        "			<i class='icon-talk1' style='font-size: 60px;'></i>" +
        "			<p>" +
        this.descForNoData +
        "</p>" +
        "		</div>" +
        //			<!-- 动态组织的数据UI -->
        (isHasItems
          ? "<ul id='im-group-member-list-content'>" + itemsHTML + "</ul>"
          : "") +
        "		</div>" +
        "	</div>" +
        "</div>";

      // 对话框id，为了防止全局取id对象发生冲突，建议必须使用
      var dialogId = RBChatDialogHelper.nextDialogId();

      // 点击保存按钮要执行的回调函数
      var fn_submitCallback = function () {
        // 创建群
        if (
          that.usedForForInit == GroupMemberDialogUsed.USED_FOR_CREATE_GROUP
        ) {
          if (that.getSelectedItems().length > 0) {
            // 向服务端提交建群请求
            that.submitCreateGroupAsyncTask(dialogId);
          } else {
            RBChatToastHelper.showToast_WARN("请选择好友", null);
          }
        }
        // 如果是群主进入到查看群成员界面，则是可以删除群员的
        else if (
          that.usedForForInit ==
          GroupMemberDialogUsed.USED_FOR_VIEW_OR_MANAGER_MEMBERS
        ) {
          // 向服务端提交删除群员请求
          that.submitDeleteGroupMemberAsyncTask(dialogId);
        }
        // 邀请入群
        else if (
          that.usedForForInit == GroupMemberDialogUsed.USED_FOR_INVITE_MEMBERS
        ) {
          // 向服务端提交邀请群员请求
          that.submitInviteToGroupAsyncTask(dialogId);
        }
        // 转让群
        else if (
          that.usedForForInit == GroupMemberDialogUsed.USED_FOR_TRANSFER
        ) {
          // 向服务端提交转让群主请求
          that.submitTransferGroupAsyncTask(dialogId);
        }
      };

      // 所有item的html拼接完成后，显示在对话模框里
      RBChatDialogHelper.showDialog(
        this.title,
        "取消",
        "确定",
        bodyHTML,
        dialogId,
        null,
        fn_submitCallback,
        this.isOKBtnShow,
        "max-width: 500px;",
        "padding: 0;",
        true,
        false
      );

      // 设置确认按钮的显示
      this.setOkButtonForSelected(dialogId, this.getSelectedCount());

      // 实现对话框中的列表Item的头像点击事件处理
      var fn_clickHead = function (event) {
        // 取出uid值
        var srcUid = $(this).attr("srcuid");
        // 点击显示个人信息
        RBChatDialogHelper.showUserInfoFromServer(false, null, srcUid, null);
        // 阻止事件继续冒泡
        event.stopPropagation();
      };

      // 实现对话框中的列表点击item事件处理
      var fn_clickItem = function (event) {
        // 取出uid值
        var srcUid = $(this).attr("srcuid");
        // 该行item所对应的返回数据中的数组索引
        var dataIndex = $(this).attr("dataIndex");

        var isSelectedValue = $(this).attr("isselected");
        var isSelected = isSelectedValue == "1" ? true : false;

        // isconsole && console.info(
        //   "[成员列表-item点击] dataIndex=" +
        //   dataIndex +
        //   ",srcUid=" +
        //   srcUid +
        //   ", isSelected=" +
        //   isSelected +
        //   ",isSelected=" +
        //   isSelected +
        //   ", groupMemberEntitys.index=" +
        //   JSON.stringify(groupMemberEntitys[dataIndex])
        // );

        if (srcUid) {
          // 界面支持checkbox的模式下，才需要进行check逻辑处理
          if (that.showCheckBox) {
            // 如果当前模式是删除群员，且该行是群主自已时，就不允许响应选择状态的改变哦
            if (!that.isGroupOwnerCanNotDeleteHimself(srcUid)) {
              // 支持多选
              if (!that.singleSelection) {
                //contentData.setSelected(!contentData.isSelected());
                that.selectedOneItem(srcUid, !isSelected);
              }
              // 支持单选
              else {
                // 先取消其它的选中
                that.unSelectedAllItem();
                // 再选中当前
                //contentData.setSelected(true);
                that.selectedOneItem(srcUid, true);
              }
            }
          }
          // 否则点击item就显示该人员的个人信息
          else {
            RBChatDialogHelper.showUserInfoFromServer(
              false,
              null,
              srcUid,
              null
            );
          }
        }

        // 设置确认按钮的显示
        that.setOkButtonForSelected(dialogId, that.getSelectedCount());

        // 阻止事件继续冒泡
        event.stopPropagation();
      };

      // 将事件循环添加到html的DOM对象上
      if (isHasItems) {
        for (var i = 0; i < groupMemberEntitys.length; i++) {
          // 每一个好友请求元数据，都是一个完整的RosterElementEntity对象（详见【接口1008-4-7】接口文档或服务端代码）
          var reqData = groupMemberEntitys[i];
          var uid = reqData.user_uid;

          // 为每一行的item增加点击事件
          $("#im-group-member_li_" + uid).click(fn_clickItem);
          // 为每一行的item头像增加点击事件
          $("#im-group-member_li_avartarimg_" + uid).click(fn_clickHead);
        }
      }
    }
    // 数据为空时
    else {
      RBChatUtils.logToConsole(
        "【RBChatGroupMemberDialog.show】成员列表数据为空，本次解析已结束。"
      );

      // 给一个空数据提示，提升用户体验
      RBChatDialogHelper.showNoDataDialog(null, "暂无更多数据");
    }
  };

  /**
   * 取消所有item的选中（状态）。
   */
  RBChatGroupMemberDialog.prototype.unSelectedAllItem = function () {
    // 所有的item
    var itemList = $("#im-group-member-list-content").children();
    // 遍历每一个item
    for (var i = 0; i < itemList.length; i++) {
      var item = itemList[i];

      if (item) {
        var itemObj = $(item);
        // 取出uid值
        var srcUid = itemObj.attr("srcuid");
        // 清除选中状态
        this.selectedOneItem(srcUid, false);
      }
    }
  };

  /**
   * 设定一个item为选中状态。
   *
   * @param uid
   * @param toSelected
   */
  RBChatGroupMemberDialog.prototype.selectedOneItem = function (
    uid,
    toSelected
  ) {
    var itemObj = $("#im-group-member_li_" + uid);
    // 取出uid值
    var srcUid = itemObj.attr("srcuid");

    // 设置选中状态的属性值
    itemObj.attr("isselected", toSelected ? "1" : "0");

    // 重置checkbox的ui显示
    var checkboxObj = $("#im-group-member_li_checkbox_" + uid);
    // 先清除所有class
    checkboxObj.removeClass();
    // 再设置class（选中或未选中状态的class样式）
    checkboxObj.addClass(toSelected ? "weui-icon-success" : "weui-icon-circle");
  };

  /**
   * 获得单选模式下被选中的用户.
   *
   * @return GroupMemberEntity
   */
  RBChatGroupMemberDialog.prototype.getSingleSelectedUser = function () {
    var retGme = null;

    // 所有的item
    var itemList = $("#im-group-member-list-content").children();
    // 遍历每一个item
    for (var i = 0; i < itemList.length; i++) {
      var item = itemList[i];
      if (item) {
        var itemObj = $(item);
        var isSelected = itemObj.attr("isselected") == "1";

        // 如果该item是“选中”的
        if (isSelected) {
          // 取出uid值
          var srcUid = itemObj.attr("srcuid");
          var nickname = $("#im-group-member_li_nickname_" + srcUid).text();

          // JS对象
          retGme = {
            user_uid: srcUid,
            nickname: nickname
          };

          // 跳出循环
          break;
        } else {
          // 继续循环，以尝试找到处于“选中”状态的item
          continue;
        }
      }
    }

    return retGme;
  };

  /**
   * 获得选中的行（只包含简单的列，主要用于提交到服务端，不必要的字段就没有必要一起发过去浪费流量）。
   * <b>注意：</b>本方法返回的集合，通常用于提交到服务端的http接口，因而要与对应的接口要求字段保持一致哦！！！
   *
   * @return {Array<Array>} 选中的item数组的2维数据形式
   */
  RBChatGroupMemberDialog.prototype.getSelectedItemsSimple = function () {
    var items = new Array();

    // 所有的item
    var itemList = $("#im-group-member-list-content").children();
    // 遍历每一个item
    for (var i = 0; i < itemList.length; i++) {
      var item = itemList[i];
      if (item) {
        var itemObj = $(item);
        var isSelected = itemObj.attr("isselected") == "1";

        // 如果该item是“选中”的
        if (isSelected) {
          // 取出uid值
          var srcUid = itemObj.attr("srcuid");
          var nickname = $("#im-group-member_li_nickname_" + srcUid).text();

          // 数组
          var row = new Array();
          row.push(this.gidForInit);
          row.push(srcUid);
          row.push(nickname);

          items.push(row);
        }
      }
    }

    return items;
  };

  /**
   * 获得当前选中的行。
   *
   * @return {Array<obj>} 对象数组
   */
  RBChatGroupMemberDialog.prototype.getSelectedItems = function () {
    var items = new Array();

    // 所有的item
    var itemList = $("#im-group-member-list-content").children();
    // 遍历每一个item
    for (var i = 0; i < itemList.length; i++) {
      var item = itemList[i];
      if (item) {
        var itemObj = $(item);
        var isSelected = itemObj.attr("isselected") == "1";

        // 如果该item是“选中”的
        if (isSelected) {
          // 取出uid值
          var srcUid = itemObj.attr("srcuid");
          var nickname = $("#im-group-member_li_nickname_" + srcUid).text();

          // JS对象
          var obj = {
            g_id: this.gidForInit,
            user_uid: srcUid,
            nickname: nickname
          };

          items.push(obj);
        }
      }
    }

    return items;
  };

  /**
   * 返回选中的行数。
   *
   * @return {Number} 选中的行数
   */
  RBChatGroupMemberDialog.prototype.getSelectedCount = function () {
    var cnt = 0;
    var itemList = $("#im-group-member-list-content").children();
    for (var i = 0; i < itemList.length; i++) {
      var item = itemList[i];

      if (item) {
        if ($(item).attr("isselected") == "1") {
          cnt += 1;
        }
      }
    }
    return cnt;
  };

  /**
   * 重置确认为初始状态：不可点击、文字内容显示为"确定"、以及按钮的UI样式为半透明效果。
   */
  RBChatGroupMemberDialog.prototype.resetOkButton = function (dialogId) {
    var $btnOK = $("#dialog-footer-okbtn-" + dialogId);
    $btnOK.removeClass("btn-blue");
    $btnOK.addClass("btn-blue-light");

    // 群主使用查看群员功能时，确认按钮显示为删除
    if (
      this.usedForForInit ==
      GroupMemberDialogUsed.USED_FOR_VIEW_OR_MANAGER_MEMBERS &&
      this.isGroupOwnerForInit
    )
      $btnOK.text("删除");
    else $btnOK.text("确定");
  };

  /**
   * 决置确认按钮的可用性。
   *
   * @param enabled true表示可用，false表示禁用
   */
  RBChatGroupMemberDialog.prototype.setOkButtonEnable = function (
    dialogId,
    enabled
  ) {
    var $btnOK = $("#dialog-footer-okbtn-" + dialogId);
    if (enabled) {
      $btnOK.removeClass("btn-blue-light");
      $btnOK.addClass("btn-blue");
    } else {
      this.resetOkButton(dialogId);
    }
  };

  /**
   * 设置确认按钮上的选中数量，并根据选中数据量决定按钮是否可点击。
   *
   * @param selectedCount 已选中的行数
   */
  RBChatGroupMemberDialog.prototype.setOkButtonForSelected = function (
    dialogId,
    selectedCount
  ) {
    if (selectedCount > 0) {
      this.setOkButtonEnable(dialogId, true);

      var $btnOK = $("#dialog-footer-okbtn-" + dialogId);
      // 群主使用查看群员功能时，确认按钮显示为删除
      if (
        this.usedForForInit ==
        GroupMemberDialogUsed.USED_FOR_VIEW_OR_MANAGER_MEMBERS &&
        this.isGroupOwnerForInit
      )
        $btnOK.text("删除(" + selectedCount + ")");
      else if (this.usedForForInit == GroupMemberDialogUsed.USED_FOR_TRANSFER)
        $btnOK.text("确定");
      else $btnOK.text("确定(" + selectedCount + ")");
    } else {
      this.setOkButtonEnable(dialogId, false);
    }
  };

  /**
   * 该行群成员是不是"我"自已。
   *
   * @param currentRow_userUid 该行数据对应的用户uid
   * @return {boolean} true表示是，否则不是
   */
  RBChatGroupMemberDialog.prototype.isMyself = function (currentRow_userUid) {
    var s = false;
    // 本地用户信息
    var localUserInfo = LocalUserInfo.getObj();

    // 如果当前显示行就是自已
    if (
      localUserInfo &&
      currentRow_userUid &&
      currentRow_userUid == localUserInfo.user_uid
    ) {
      s = true;
    }

    return s;
  };

  /**
   * 判断当前界面模式是不是删除群员且当前行正是群主自已（本方法的作用是用于删除
   * 群成员的界面时，不要让群主把自已给删除罗！）.
   *
   * @param currentRow_userUid 该行数据对应的用户uid
   * @return {boolean} true表示当前行正是群主自已且当前界面模式为删除群成员，否则不是
   */
  RBChatGroupMemberDialog.prototype.isGroupOwnerCanNotDeleteHimself = function (
    currentRow_userUid
  ) {
    var s = false;

    // 此判断表示是否是处于删除群成员的界面模式下
    if (
      this.usedForForInit ==
      GroupMemberDialogUsed.USED_FOR_VIEW_OR_MANAGER_MEMBERS &&
      this.isGroupOwnerForInit
    ) {
      // 且当前显示行就是群主自已，就不需要显示选择框了（难道他自已还有删除自已啊？！）
      if (this.isMyself(currentRow_userUid)) return true;
    }

    return s;
  };

  /**
   * 构造一个GroupMemberEntity对象。
   *
   * @param ree RosterElementEntity对象
   * @return {*} 返回GroupMemberEntity对象
   */
  RBChatGroupMemberDialog.prototype.constructFromRosterElement = function (ree) {
    if (ree) {
      // GroupMemberEntity 对象
      var m = {
        g_id: this.gidForInit,
        user_uid: ree.user_uid,
        nickname: ree.nickname,
        selected: false,
        userAvatarFileName: ree.userAvatarFileName
      };

      return m;
    }
    return null;
  };

  /**
   * 提交转让群主请求到服务端，以及转让成功后的UI界面显示等完整处理逻辑。
   *
   * @param dialogId
   */
  RBChatGroupMemberDialog.prototype.submitTransferGroupAsyncTask = function (
    dialogId
  ) {
    var that = this;

    // 本地用户信息
    var localUserUid = LocalUserInfo.getUid();
    if (localUserUid) {
      // 新群主信息
      var transferTo = this.getSingleSelectedUser();
      if (transferTo) {
        var transgerNickname = GroupsProvider.getMickNameInGroup(
          transferTo.nickname,
          transferTo.nickname_ingroup
        );

        // 调用HTTP REST接口：“【接口1016-24-25】转让本群”，具体参数和返回值，详见接口文档或服务端代码。
        RBChatRestHelper.submitTransferGroupToServer(
          localUserUid,
          transferTo.user_uid,
          transgerNickname,
          this.gidForInit,
          // 成功后的回调
          function (returnValue) {
            if (returnValue) {
              // 转让成功
              if ("1" == returnValue) {
                // 先关闭成员选择对话框
                RBChatDialogHelper.closeDialog(dialogId);
                // 显示一个toast提示
                RBChatToastHelper.showToast_OK("转让成功！", null);

                var ge = GroupsProvider.getGroupInfoByGid(that.gidForInit);
                if (ge) {
                  // 更新新群主uid
                  ge.g_owner_user_uid = transferTo.user_uid;
                  // 更新新群主昵称
                  ge.g_owner_name = transgerNickname;

                  // 先：更新本地缓存中的群组基本信息数据
                  GroupsProvider.updateGroup(ge);
                  // 再：刷新新群组基本信息的UI显示
                  RBChatRightDetailUI.refreshGroupBaseInfo(
                    that.gidForInit,
                    null
                  );
                  // 同时：取消群组列表中的“群主”标识显示
                  RBChatGroupsUI.updateGroupOwnerFlagShow(
                    that.gidForInit,
                    false
                  );
                  // 最后：往聊天界面中显示一条被"我"(我就是群主自已了，不然哪有转让权限)转让群主权限
                  //成功的系统通知给"自已"看（此通知并非服务器发出，而是本地准备好的，仅用UI显示）
                  GChatDataHelper.addSystenInfo_transferSucessForLocalUser(
                    ge.g_owner_name,
                    that.gidForInit,
                    ge.g_name
                  );
                }
              } else if ("2" == returnValue) {
                RBChatDialogHelper.showAlertDialog_WARN(
                  "转让失败",
                  "您已不是群主，本次转让失败！"
                );
              } else if ("3" == returnValue) {
                RBChatDialogHelper.showAlertDialog_WARN(
                  "转让失败",
                  transgerNickname + "不在群内，本次转让失败！"
                );
              }
            } else {
              RBChatUtils.logToConsole_WARN(
                "[submitTransferGroupAsyncTask] 转让群主请求完成，但服务端返回值是空！(" +
                returnValue +
                ")"
              );
            }
          },
          // 失败后的回调
          function (errorThrownStr) {
            RBChatDialogHelper.showAlertDialog_WARN(
              "转让失败",
              "转让群主失败了，可能是网络故障，请稍后再试！"
            );
          }
        );
      } else {
        RBChatDialogHelper.showAlertDialog_WARN(
          "转让失败",
          "没有选中转让的对象！"
        );
      }
    }
  };

  /**
   * 提交邀请群成员请求到服务端，以及邀请成功后的UI界面显示等完整处理逻辑。
   *
   * @param dialogId
   */
  RBChatGroupMemberDialog.prototype.submitInviteToGroupAsyncTask = function (
    dialogId
  ) {
    var that = this;

    // 本地用户信息
    var localUser = LocalUserInfo.getObj();
    if (localUser) {
      // 要邀请的群员列表（2维数组）
      var willBeInvite = this.getSelectedItemsSimple();
      if (willBeInvite != null && willBeInvite.length > 0) {
        // 调用HTTP REST接口：“【接口1016-24-24】邀请入群”，具体参数和返回值，详见接口文档或服务端代码。
        RBChatRestHelper.submitInviteToGroupToServer(
          localUser.user_uid,
          localUser.nickname,
          this.gidForInit,
          willBeInvite,
          // 成功后的回调
          function (returnValue) {
            if (returnValue) {
              // 邀请成功
              if ("1" == returnValue) {
                // 群组信息（GroupEntity对象）
                var ge = GroupsProvider.getGroupInfoByGid(that.gidForInit);
                if (ge) {
                  var membersBeInvite = that.getSelectedItems();

                  // 先关闭成员选择对话框
                  RBChatDialogHelper.closeDialog(dialogId);
                  // 显示一个toast提示
                  RBChatToastHelper.showToast_OK("邀请成功！", null);

                  //// 先：邀请群成员后更新群信息UI里的群成员数
                  //RBChatRightDetailUI.updateGroupMembersCountShow(that.gidForInit, membersBeInvite.length);
                  // 先：更新本地缓存数据中的当前群成员总数
                  GroupsProvider.updateGroupMemberCount(
                    that.gidForInit,
                    membersBeInvite.length
                  );
                  // 再：刷新新群组基本信息的UI显示
                  RBChatRightDetailUI.refreshGroupBaseInfo(
                    that.gidForInit,
                    null
                  );
                  // 最后：往聊天界面中显示一条被"我"邀请入群成功的系统通知给"自已"看（此通知并非服务器发出，而是本地准备好的，仅用UI显示）
                  GChatDataHelper.addSystenInfo_inviteMembersSucessForLocalUser(
                    membersBeInvite,
                    that.gidForInit,
                    ge.g_name
                  );

                  // 因群员数量的变更，即时更新群头像的显示哦
                  that.forceRefreshGroupAvatarShow(that.gidForInit);
                }
              }
              // 邀请失败
              else {
                RBChatDialogHelper.showAlertDialog_WARN(
                  "邀请失败",
                  "邀请群员失败，请稍后再试！"
                );
              }
            } else {
              RBChatUtils.logToConsole_WARN(
                "[submitInviteToGroupAsyncTask] 邀请群员请求完成，但服务端返回值是空！(" +
                returnValue +
                ")"
              );
            }
          },
          // 失败后的回调
          function (errorThrownStr) {
            RBChatDialogHelper.showAlertDialog_WARN(
              "邀请失败",
              "邀请好友入群失败了，可能是网络故障，请稍后再试！"
            );
          }
        );
      } else {
        RBChatDialogHelper.showAlertDialog_WARN(
          "邀请失败",
          "没有需要邀请的对象！"
        );
      }
    }
  };

  /**
   * 提交删除群成员请求到服务端，以及删除成功后的UI界面显示等完整处理逻辑。
   *
   * @param dialogId
   */
  RBChatGroupMemberDialog.prototype.submitDeleteGroupMemberAsyncTask = function (
    dialogId
  ) {
    var that = this;

    // 本地用户信息
    var localUser = LocalUserInfo.getObj();
    if (localUser) {
      // 要删除的群员列表（2维数组）
      var willBeDelete = this.getSelectedItemsSimple();
      if (willBeDelete != null && willBeDelete.length > 0) {
        // 调用HTTP REST接口：“【接口1016-24-23】删除群成员或退群”，具体参数和返回值，详见接口文档或服务端代码。
        RBChatRestHelper.submitDeleteOrQuitGroupToServer(
          localUser.user_uid,
          localUser.nickname,
          this.gidForInit,
          willBeDelete,
          // 成功后的回调
          function (returnValue) {
            if (returnValue) {
              // 删除成功
              if ("1" == returnValue) {
                // 群组信息（GroupEntity对象）
                var ge = GroupsProvider.getGroupInfoByGid(that.gidForInit);
                if (ge) {
                  var membersBeDelete = that.getSelectedItems();

                  // 先关闭成员选择对话框
                  RBChatDialogHelper.closeDialog(dialogId);
                  // 显示一个toast提示
                  RBChatToastHelper.showToast_OK("删除成功！", null);

                  //// 先：删除群成员后更新群信息UI里的群成员数
                  //RBChatRightDetailUI.updateGroupMembersCountShow(that.gidForInit, -membersBeDelete.length);
                  // 先：更新本地缓存数据中的当前群成员总数
                  GroupsProvider.updateGroupMemberCount(
                    that.gidForInit,
                    -membersBeDelete.length
                  );
                  // 再：刷新新群组基本信息的UI显示
                  RBChatRightDetailUI.refreshGroupBaseInfo(
                    that.gidForInit,
                    null
                  );
                  // 最后：往聊天界面中显示一条被"我"(我就是群主自已了，不然哪有移除权限)删除群员成功
                  // 的系统通知给"自已"看（此通知并非服务器发出，而是本地准备好的，仅用UI显示）
                  GChatDataHelper.addSystenInfo_removeMembersSucessForLocalUser(
                    membersBeDelete,
                    that.gidForInit,
                    ge.g_name
                  );

                  // 因群员数量的变更，即时更新群头像的显示哦
                  that.forceRefreshGroupAvatarShow(that.gidForInit);
                }
              }
              // 删除失败
              else {
                RBChatDialogHelper.showAlertDialog_WARN(
                  "删除失败",
                  "删除群员失败，请稍后再试！"
                );
              }
            } else {
              RBChatUtils.logToConsole_WARN(
                "[submitDeleteGroupMemberAsyncTask] 删除员请求完成，但服务端返回值是空！(" +
                returnValue +
                ")"
              );
            }
          },
          // 失败后的回调
          function (errorThrownStr) {
            RBChatDialogHelper.showAlertDialog_WARN(
              "删除失败",
              "删除群员失败了，可能是网络故障，请稍后再试！"
            );
          }
        );
      } else {
        RBChatDialogHelper.showAlertDialog_WARN(
          "删除失败",
          "没有需要删除的群成员！"
        );
      }
    }
  };

  /**
   * 提交创建群请求到服务端，以及建群成功后的UI界面显示等完整处理逻辑。
   *
   * @param dialogId
   */
  RBChatGroupMemberDialog.prototype.submitCreateGroupAsyncTask = function (
    dialogId
  ) {
    var that = this;

    // 本地用户信息
    // var localUser = LocalUserInfo.getObj();
    var localUser = localStorage.getItem("userim");
    localUser = JSON.parse(localUser);
    // isconsole && console.log("localUser1111111111", localUser);
    if (localUser) {
      // 要创建群的群组成员（一组GroupMemberEntity数组）
      var members = this.getSelectedItems();

      // 创建群时，群成员要加上"我自已"啊
      if (members.length > 0 && localUser) {
        // "我自已"
        var myself = {
          user_uid: localUser.user_uid,
          nickname: localUser.nickname
          //'userAvatarFileName' : localUser.userAvatarFileName
        };

        // 加入到群成员数据列表中（放到数组尾）
        members.unshift(myself);
      }

      // 调用HTTP REST接口：“【接口1016-24-7】创建群组”，具体参数和返回值，详见接口文档或服务端代码。
      RBChatRestHelper.submitCreateGroupToServer(
        localUser.user_uid,
        localUser.nickname,
        members,
        // 成功后的回调
        function (returnValue) {
          if (returnValue) {
            // 返回值“0”表示服务端虽成功处理完成接口请求，但建群是失败的！(详见"【接口1016-24-7】"文档)
            if ("0" == returnValue) {
              RBChatDialogHelper.showAlertDialog_WARN(
                "失败提示",
                "建群失败，请稍后再试！"
              );
              return;
            }
            // 建群成功
            else {
              // 建成功时，服务端返回的是封装了新群基本信息的GroupEntity对象，
              // GroupEntity对象详见：http://docs.52im.net/extend/docs/api/rainbowchatserver4_pro/com/x52im/rainbowchat/http/logic/dto/GroupEntity.html
              var newGroup = JSON.parse(returnValue);

              if (newGroup) {
                // 先关闭成员选择对话框
                RBChatDialogHelper.closeDialog(dialogId);
                // 显示一个toast提示
                RBChatToastHelper.showToast_OK("建群成功了！", null);

                // 新群组基本信息对象放入本地群组列表缓存中
                GroupsProvider.putGroup(0, newGroup);
                // 在群组列表中的UI中显示出该新建的群组item
                RBChatGroupsUI.add(newGroup, true);
                // 往聊天界面中显示一条被"我"邀请入群成功的系统通知给"自已"看（此通知并非服务器发出，而是本地准备好的，仅用UI显示）
                GChatDataHelper.addSystenInfo_inviteMembersSucessForLocalUser(
                  members,
                  newGroup.g_id,
                  newGroup.g_name
                );
                // 进入刚建好的这个群组聊天界面
                RBChatAlarmsUI.selectedItem(
                  AlarmMessageType.groupChatMessage,
                  newGroup.g_id
                );
              } else {
                RBChatUtils.logToConsole_WARN(
                  "[submitCreateGroupAsyncTask] 建群请求完成，但 newGroup 是空！(" +
                  newGroup +
                  ")"
                );
              }
            }
          } else {
            RBChatUtils.logToConsole_WARN(
              "[submitCreateGroupAsyncTask] 建群请求完成，但服务端返回值是空！(" +
              returnValue +
              ")"
            );
          }
        },
        // 失败后的回调
        function (errorThrownStr) {
          cons.log('失败后的回调')
          // RBChatDialogHelper.showAlertDialog_WARN(
          //   "创建失败",
          //   "创建群组失败了，可能是网络故障，请稍后再试！"
          // );
        }
      );
    } else {
      RBChatUtils.logToConsole_WARN(
        "[submitCreateGroupAsyncTask] 本地用户信息数据是空！(" + localUser + ")"
      );
    }
  };

  /**
   * 强制刷新群组头像在各处的显示（此种情况主要用于：群成员变动等情况时，群头像可能已经在服务端重新生成，刷新的目的是为了及时同步显示之）。
   *
   * @param gid
   */
  RBChatGroupMemberDialog.prototype.forceRefreshGroupAvatarShow = function (
    gid
  ) {
    RBChatAlarmsUI.updateGroupAvatarShow(gid);
    RBChatGroupsUI.updateGroupAvatarShow(gid);
    RBChatRightDetailUI.refreshGroupAvatarShow(gid);
  };

  // 注意：此处的参数是传递给 RBChatGroupMemberDialog 的构造函数的哦
  return new RBChatGroupMemberDialog(usedFor, gid, isGroupOwner);
};

/**
 * 显示用户选择对话框的工厂函数（调用本函数将新建并返回一个用户选择对话框的新对象）.
 *
 * 【RBChatUserChooserDialogFactory的代码设计模式和思路说明】：
 *  - 1）RBChatUserChooserDialogFactory相当于一个函数，此函数的目的是返回一个新的 RBChatUserChooserDialog
 *      对象，而RBChatUserChooserDialog 对象才是对话框逻辑的封装实现者。
 *  - 2）调用RBChatUserChooserDialogFactory时，只需要像普通的JS函数一样调用即可，而且它的返回值每次都是一个新
 *      的RBChatUserChooserDialog对象。
 *  - 3）RBChatUserChooserDialogFactory作为函数套在RBChatUserChooserDialog的外面，只是为了更好地进行代码封
 *      装，而不至于让RBChatUserChooserDialog类的代码显的分散和杂乱而已。
 *
 * @param usedForForInit 用途，详见：rbchat_config.js中的UserChooserDialogUsed对象
 * @param chatTypeForInit 聊天类型（比如：用于一对一聊还是群聊中），详见：rbchat_config.js中的ChatModeType对象
 * @param toIdForInit 本界面选中的数据要发送给的目标id，注意：目前本字段仅用于 usedForForInit==USED_FOR_SEND_CONTACT_MESSAGE && chatType=好友或陌生人聊天时
 *      ，其它情况下本参数无意义，可以填null！
 * @returns {*} RBChatGroupMemberDialog对象
 */
RBChatUserChooserDialogFactory = function (
  usedForForInit,
  chatTypeForInit,
  toIdForInit
) {
  // 构造器（相当于java里的构造方法）
  var RBChatUserChooserDialog = function (a1, a2, a3) {
    /**
     * 调用者传进来的参数：：本界面的业务用途（比如：用于什么功能）。
     * @see rbchat_config.js中的UserChooserDialogUsed对象 */
    this.usedForForInit = a1;
    /**
     * 调用者传进来的参数：聊天类型（比如：用于一对一聊还是群聊中）。
     * @see rbchat_config.js中的ChatModeType对象 */
    this.chatTypeForInit = a2;
    /**
     * 调用者传进来的参数：本界面选中的数据要发送给的目标id
     * 注意：目前本字段仅用于 #usedForForInit==USED_FOR_SEND_CONTACT_MESSAGE && chatType=好友或陌生人聊天时
     *      ，其它情况下本参数无意义，可以填null！*/
    this.toIdForInit = a3;

    RBChatUtils.logToConsole(
      "【用户选择界面】调用者传进来的参数：usedForForInit=" +
      this.usedForForInit +
      ", chatTypeForInit=" +
      this.chatTypeForInit +
      ", toIdForInit=" +
      this.toIdForInit
    );

    // 是否显示选择框
    this.showCheckBox = true;
    // 是否支持单选
    this.singleSelection = false;
    // 对话框标题内容
    this.title = "";
    // 无列表数据时要显示的文本信息
    this.descForNoData = "";
    // 是否显示“确认”按钮
    this.isOKBtnShow = true;

    if (
      this.usedForForInit == UserChooserDialogUsed.USED_FOR_SEND_CONTACT_MESSAGE
    ) {
      this.title = "选择好友";
      this.isOKBtnShow = true;
      this.showCheckBox = true;
      this.singleSelection = true;
      this.descForNoData = "<span>暂无更多数据供选择</span>";
    }
  };

  /**
   * 根据不同的场景功能，决定对话框里的数据、ui显示及后绪的功能逻辑。
   *
   *
   * @see #showWithDialog()
   */
  RBChatUserChooserDialog.prototype.loadAndShow = function () {
    var that = this;

    // 准备创建群数据（直接取我的本地好友列表即可）
    if (
      this.usedForForInit == UserChooserDialogUsed.USED_FOR_SEND_CONTACT_MESSAGE
    ) {
      var memberList = new Array();

      // 我的好友列表数据（RosterElementEntity数组）
      // RosterElementEntity对象详见：http://docs.52im.net/extend/docs/api/rainbowchatserver4_pro/com/x52im/rainbowchat/http/logic/dto/RosterElementEntity.html
      var myRoster = RosterProvider.getRosterData();
      if (myRoster && myRoster.length > 0) {
        //for (RosterElementEntity ree : myRoster.getDataList())
        for (var i = 0; i < myRoster.length; i++) {
          // RosterElementEntity对象
          var ree = myRoster[i];

          // 当是一对一聊天（好友或陌生人时），要对可选的名片列表去除接收者自已（向他发送他自已的名片就没意义了，微信也是这种逻辑）
          if (
            (chatTypeForInit == ChatModeType.CHAT_TYPE_FRIEND$CHAT ||
              chatTypeForInit == ChatModeType.CHAT_TYPE_GUEST$CHAT) &&
            toIdForInit != null &&
            toIdForInit == ree.user_uid
          ) {
            continue;
          }

          // 构造一个新的 UserEntity 对象
          var m = this.constructFromRosterElement(ree);
          if (m) memberList.push(m);
        }
      }

      this.showWithDialog(memberList);
    }
    //else if (..){
    //}
  };

  /**
   * 将准备好的列表数据在UI上显示出来，并自动根据业务类型显示相应的功能等。
   *
   * @param userEntitys 列表数据列表（即UserEntity对象数组）
   */
  RBChatUserChooserDialog.prototype.showWithDialog = function (userEntitys) {
    var that = this;

    if (userEntitys && userEntitys.length > 0) {
      RBChatUtils.logToConsole(
        "【RBChatUserChooserDialog.show】用户列表数据行数：" +
        userEntitys.length
      );

      // 构建所有item的html
      var itemsHTML = "";
      // 是否有item行
      var isHasItems = userEntitys.length > 0;

      // 用数据构建列表的html
      for (var i = 0; i < userEntitys.length; i++) {
        // 每一个元数据，都是一个完整的UserEntity对象
        var entityData = userEntitys[i];

        // 用户id
        var user_uid = entityData.user_uid;
        // 用户昵称
        var nickname = entityData.nickname;
        // 本字段仅用于客户端UI界面使用，与服务端无关。表示UI界面上的选中情况。
        var selected = entityData.selected;

        RBChatUtils.logToConsole(
          "》》》》》该行用户数据为：" +
          entityData +
          ", " +
          JSON.stringify(entityData)
        );

        // true表示item里将显示checkbox，否则不显示
        var itemShowCheckBox = false;
        // 是否显示选择框
        if (this.showCheckBox) {
          itemShowCheckBox = true;
        } else {
          itemShowCheckBox = false;
        }

        // 将每一个item的html拼接起来
        itemsHTML +=
          "<li style='cursor: pointer;' id='im-user-chooser_li_" +
          user_uid +
          "' srcuid='" +
          user_uid +
          "' dataindex='" +
          i +
          "' isselected='" +
          (selected ? "1" : "0") +
          "'>" +
          "	<div>" +
          "		<div class='avatar-source human'>" +
          "			<img id='im-user-chooser_li_avartarimg_" +
          user_uid +
          "' srcuid='" +
          user_uid +
          "' style='z-index: 99;' src='" +
          RBChatUtils.getUserAvatarDownloadURL(user_uid, true) +
          "'>" +
          "		</div>" +
          "		<div class='info'>" +
          "			<h4><span id='im-user-chooser_li_nickname_" +
          user_uid +
          "' class='msg_title'>" +
          nickname +
          "</span></h4>" +
          "			<p>" +
          "				<span>ID: " +
          user_uid +
          "</span>" +
          "			</p>" +
          (itemShowCheckBox
            ? "			<i id='im-user-chooser_li_checkbox_" +
            user_uid +
            "' class='" +
            (selected ? "weui-icon-success" : "weui-icon-circle") +
            "'></i>"
            : "") +
          "		</div>" +
          "	</div>" +
          "</li>";
      }

      // 将拼接好的html整好到即将到放dialog中的body的html中
      var bodyHTML =
        "<div id='im-user-chooser-list-wrapper' class='kchat-im-panel-userlist'>" +
        "	<div>" +
        "		<div class='kchat-talk-list-group'>" +
        //			<!-- 当列表数据为空时要显示的提示信息 -->
        "		<div id='im-user-chooser-list-empty' class='kchat-talk-list-empty' " +
        (isHasItems ? "style='display: none;'>" : "") +
        ">" +
        "			<i class='icon-talk1' style='font-size: 60px;'></i>" +
        "			<p>" +
        this.descForNoData +
        "</p>" +
        "		</div>" +
        //			<!-- 动态组织的数据UI -->
        (isHasItems
          ? "<ul id='im-user-chooser-list-content'>" + itemsHTML + "</ul>"
          : "") +
        "		</div>" +
        "	</div>" +
        "</div>";

      // 对话框id，为了防止全局取id对象发生冲突，建议必须使用
      var dialogId = RBChatDialogHelper.nextDialogId();

      // 点击保存按钮要执行的回调函数
      var fn_submitCallback = function () {
        // 选择要发送的个人名片
        if (
          usedForForInit == UserChooserDialogUsed.USED_FOR_SEND_CONTACT_MESSAGE
        ) {
          // UserEntity对象
          var ue = that.getSingleSelectedUser();
          if (ue) {
            RBChatUtils.logToConsole(
              "【RBChatUserChooserDialog.show】选择完成，uid=" +
              ue.user_uid +
              ", uname=" +
              ue.nickname
            );

            var fn_sucess_send = function () {
              // 关闭用户选择对话框
              RBChatDialogHelper.closeDialog(dialogId);
            };

            // 发出消息指令
            RBChatChattingContentPaneUI.doSendContactMessage4IM(
              ue.user_uid,
              ue.nickname,
              fn_sucess_send
            );
          } else {
            RBChatToastHelper.showAlertDialog_WARN("无法发送", "选择结果为空!");
          }

          //alert('点击了确认按钮。dialogId='+dialogId);
        }
      };

      // 所有item的html拼接完成后，显示在对话模框里
      RBChatDialogHelper.showDialog(
        this.title,
        "取消",
        "确认",
        bodyHTML,
        dialogId,
        null,
        fn_submitCallback,
        this.isOKBtnShow,
        "max-width: 500px;",
        "padding: 0;",
        true,
        false
      );

      // 设置确认按钮的显示
      this.setOkButtonForSelected(dialogId, this.getSelectedCount());

      // 实现对话框中的列表Item的头像点击事件处理
      var fn_clickHead = function (event) {
        // 取出uid值
        var srcUid = $(this).attr("srcuid");
        // 点击显示个人信息
        RBChatDialogHelper.showUserInfoFromServer(false, null, srcUid, null);
        // 阻止事件继续冒泡
        event.stopPropagation();
      };

      // 实现对话框中的列表点击item事件处理
      var fn_clickItem = function (event) {
        // 取出uid值
        var srcUid = $(this).attr("srcuid");
        // 该行item所对应的返回数据中的数组索引
        var dataIndex = $(this).attr("dataIndex");

        var isSelectedValue = $(this).attr("isselected");
        var isSelected = isSelectedValue == "1" ? true : false;

        // isconsole && console.info(
        //   "[用户选择列表-item点击] dataIndex=" +
        //   dataIndex +
        //   ",srcUid=" +
        //   srcUid +
        //   ", isSelected=" +
        //   isSelected +
        //   ",isSelected=" +
        //   isSelected +
        //   ", userEntitys.index=" +
        //   JSON.stringify(userEntitys[dataIndex])
        // );

        if (srcUid) {
          // 界面支持checkbox的模式下，才需要进行check逻辑处理
          if (that.showCheckBox) {
            // 支持多选
            if (!that.singleSelection) {
              //contentData.setSelected(!contentData.isSelected());
              that.selectedOneItem(srcUid, !isSelected);
            }
            // 支持单选
            else {
              // 先取消其它的选中
              that.unSelectedAllItem();
              // 再选中当前
              //contentData.setSelected(true);
              that.selectedOneItem(srcUid, true);
            }
          }
          // 否则点击item就显示该人员的个人信息
          else {
            RBChatDialogHelper.showUserInfoFromServer(
              false,
              null,
              srcUid,
              null
            );
          }
        }

        // 设置确认按钮的显示
        that.setOkButtonForSelected(dialogId, that.getSelectedCount());

        // 阻止事件继续冒泡
        event.stopPropagation();
      };

      // 将事件循环添加到html的DOM对象上
      if (isHasItems) {
        for (var i = 0; i < userEntitys.length; i++) {
          // 每一个好友请求元数据，都是一个完整的RosterElementEntity对象（详见【接口1008-4-7】接口文档或服务端代码）
          var reqData = userEntitys[i];
          var uid = reqData.user_uid;

          // 为每一行的item增加点击事件
          $("#im-user-chooser_li_" + uid).click(fn_clickItem);
          // 为每一行的item头像增加点击事件
          $("#im-user-chooser_li_avartarimg_" + uid).click(fn_clickHead);
        }
      }
    }
    // 数据为空时
    else {
      RBChatUtils.logToConsole(
        "【RBChatUserChooserDialog.show】列表数据为空，本次解析已结束。"
      );

      // 给一个空数据提示，提升用户体验
      RBChatDialogHelper.showNoDataDialog(null, "暂无更多数据");
    }
  };

  /**
   * 取消所有item的选中（状态）。
   */
  RBChatUserChooserDialog.prototype.unSelectedAllItem = function () {
    // 所有的item
    var itemList = $("#im-user-chooser-list-content").children();
    // 遍历每一个item
    for (var i = 0; i < itemList.length; i++) {
      var item = itemList[i];

      if (item) {
        var itemObj = $(item);
        // 取出uid值
        var srcUid = itemObj.attr("srcuid");
        // 清除选中状态
        this.selectedOneItem(srcUid, false);
      }
    }
  };

  /**
   * 设定一个item为选中状态。
   *
   * @param uid
   * @param toSelected
   */
  RBChatUserChooserDialog.prototype.selectedOneItem = function (
    uid,
    toSelected
  ) {
    var itemObj = $("#im-user-chooser_li_" + uid);
    // 取出uid值
    var srcUid = itemObj.attr("srcuid");

    // 设置选中状态的属性值
    itemObj.attr("isselected", toSelected ? "1" : "0");

    // 重置checkbox的ui显示
    var checkboxObj = $("#im-user-chooser_li_checkbox_" + uid);
    // 先清除所有class
    checkboxObj.removeClass();
    // 再设置class（选中或未选中状态的class样式）
    checkboxObj.addClass(toSelected ? "weui-icon-success" : "weui-icon-circle");
  };

  /**
   * 获得单选模式下被选中的用户.
   *
   * @return UserEntity
   */
  RBChatUserChooserDialog.prototype.getSingleSelectedUser = function () {
    var retGme = null;

    // 所有的item
    var itemList = $("#im-user-chooser-list-content").children();
    // 遍历每一个item
    for (var i = 0; i < itemList.length; i++) {
      var item = itemList[i];
      if (item) {
        var itemObj = $(item);
        var isSelected = itemObj.attr("isselected") == "1";

        // 如果该item是“选中”的
        if (isSelected) {
          // 取出uid值
          var srcUid = itemObj.attr("srcuid");
          var nickname = $("#im-user-chooser_li_nickname_" + srcUid).text();

          // JS对象
          retGme = {
            user_uid: srcUid,
            nickname: nickname
          };

          // 跳出循环
          break;
        } else {
          // 继续循环，以尝试找到处于“选中”状态的item
          continue;
        }
      }
    }

    return retGme;
  };

  /**
   * 获得当前选中的行。
   *
   * @return {Array<obj>} 对象数组
   */
  RBChatUserChooserDialog.prototype.getSelectedItems = function () {
    var items = new Array();

    // 所有的item
    var itemList = $("#im-user-chooser-list-content").children();
    // 遍历每一个item
    for (var i = 0; i < itemList.length; i++) {
      var item = itemList[i];
      if (item) {
        var itemObj = $(item);
        var isSelected = itemObj.attr("isselected") == "1";

        // 如果该item是“选中”的
        if (isSelected) {
          // 取出uid值
          var srcUid = itemObj.attr("srcuid");
          var nickname = $("#im-user-chooser_li_nickname_" + srcUid).text();

          // JS对象
          var obj = {
            user_uid: srcUid,
            nickname: nickname
          };

          items.push(obj);
        }
      }
    }

    return items;
  };

  /**
   * 返回选中的行数。
   *
   * @return {Number} 选中的行数
   */
  RBChatUserChooserDialog.prototype.getSelectedCount = function () {
    var cnt = 0;
    var itemList = $("#im-user-chooser-list-content").children();
    for (var i = 0; i < itemList.length; i++) {
      var item = itemList[i];

      if (item) {
        if ($(item).attr("isselected") == "1") {
          cnt += 1;
        }
      }
    }
    return cnt;
  };

  /**
   * 重置确认为初始状态：不可点击、文字内容显示为"确定"、以及按钮的UI样式为半透明效果。
   */
  RBChatUserChooserDialog.prototype.resetOkButton = function (dialogId) {
    var $btnOK = $("#dialog-footer-okbtn-" + dialogId);
    $btnOK.removeClass("btn-blue");
    $btnOK.addClass("btn-blue-light");

    if (
      this.usedForForInit == UserChooserDialogUsed.USED_FOR_SEND_CONTACT_MESSAGE
    )
      $btnOK.text("发送此名片");
    else $btnOK.text("确定");
  };

  /**
   * 决置确认按钮的可用性。
   *
   * @param enabled true表示可用，false表示禁用
   */
  RBChatUserChooserDialog.prototype.setOkButtonEnable = function (
    dialogId,
    enabled
  ) {
    var $btnOK = $("#dialog-footer-okbtn-" + dialogId);
    if (enabled) {
      $btnOK.removeClass("btn-blue-light");
      $btnOK.addClass("btn-blue");
    } else {
      this.resetOkButton(dialogId);
    }
  };

  /**
   * 设置确认按钮上的选中数量，并根据选中数据量决定按钮是否可点击。
   *
   * @param selectedCount 已选中的行数
   */
  RBChatUserChooserDialog.prototype.setOkButtonForSelected = function (
    dialogId,
    selectedCount
  ) {
    if (selectedCount > 0) {
      this.setOkButtonEnable(dialogId, true);

      var $btnOK = $("#dialog-footer-okbtn-" + dialogId);
      if (
        this.usedForForInit ==
        UserChooserDialogUsed.USED_FOR_SEND_CONTACT_MESSAGE
      )
        $btnOK.text("发送此名片");
      else $btnOK.text("确定(" + selectedCount + ")");
    } else {
      this.setOkButtonEnable(dialogId, false);
    }
  };

  /**
   * 构造一个UserEntity对象。
   *
   * @param ree RosterElementEntity对象
   * @return {*} 返回UserEntity对象
   */
  RBChatUserChooserDialog.prototype.constructFromRosterElement = function (ree) {
    if (ree) {
      // UserEntity 对象
      var m = {
        user_uid: ree.user_uid,
        nickname: ree.nickname,
        selected: false
      };

      return m;
    }
    return null;
  };

  // 注意：此处的参数是传递给 RBChatUserChooserDialog 的构造函数的哦
  return new RBChatUserChooserDialog(
    usedForForInit,
    chatTypeForInit,
    toIdForInit
  );
};

/**
 * 显示“位置”消息中要用到的地图选择或醒看对话框的工厂函数（调用本函数将新建并返回一个地图选择或显示对话框的新对象）.
 *
 * 【RBChatMsgLocationDialogFactory的代码设计模式和思路说明】：
 *  - 1）RBChatMsgLocationDialogFactory相当于一个函数，此函数的目的是返回一个新的 RBChatMsgLocationDialog
 *      对象，而RBChatMsgLocationDialog 对象才是对话框逻辑的封装实现者。
 *  - 2）调用RBChatMsgLocationDialogFactory时，只需要像普通的JS函数一样调用即可，而且它的返回值每次都是一个新
 *      的RBChatMsgLocationDialog对象。
 *  - 3）RBChatMsgLocationDialogFactory作为函数来独立模块实现，只是为了更好地进行代码封
 *      装，而不至于让消息发送模块的代码显的分散和杂乱而已。
 *
 * 高德地图官方资料：
 * 入门教程：https://lbs.amap.com/api/javascript-api/guide/abc/prepare
 * 开发手册：https://lbs.amap.com/api/javascript-api/reference/core
 * 范例代码：https://lbs.amap.com/api/javascript-api/example/map-lifecycle/map-show
 *
 * @param usedForSelect 用途，true表示用于“位置”消息的选择（发送消息时），否则用于“位置”消息的位置查看（收到的消息）
 * @param locationMeta 本参数仅当 usedForSelect==false时有意义，表示要查看的位置点信
 *                      息（见：rhcgat_cache.js文件中的Factory.prototype.createChatMsgEntity_COME_LOCATON()方法）
 * @returns {RBChatMsgLocationDialog} RBChatMsgLocationDialog对象
 * @constructor
 * @seince 2.0
 */
RBChatMsgLocationDialogFactory = function (usedForSelect, locationMeta) {
  // 构造器（相当于java里的构造方法）
  var RBChatMsgLocationDialog = function (a1, a2) {
    /** 调用者传进来的参数：本界面的用途(true表示用于位置选择，否则仅用于位置查看) */
    this.usedForSelect = a1;
    this.locationMetaForView = a2;

    RBChatUtils.logToConsole(
      "【位置消息-地图】调用者传进来的参数：usedForSelect=" +
      this.usedForSelect +
      ", locationMetaForView=" +
      JSON.stringify(this.locationMetaForView)
    );

    if (this.usedForSelect) {
      this.title = "选择要发送的位置";
    } else {
      this.title = "查看位置信息";
    }
  };

  /**
   * 在对话框中显示。
   */
  RBChatMsgLocationDialog.prototype.showWithDialog = function () {
    var that = this;
    // 对话框id，为了防止全局取id对象发生冲突，建议必须使用
    var dialogId = RBChatDialogHelper.nextDialogId();

    // 要显示于对话框中的html内容
    var bodyHTML =
      '<div id="im-panel-main-chat-locationmsg-map_wrapper" class="locationmsg-map">' +
      '    <div id="im-panel-main-chat-locationmsg-map_container"></div>' +
      (that.usedForSelect
        ? '    <img id="im-panel-main-chat-locationmsg-map_centerpinimg" class="center_pin_img" src="../images/chatting_location_current_pin_big_icon.png"/>'
        : "") +
      '    <div class="location_result">' +
      '        <div class="location_result_content">' +
      '            <h4 id="im-panel-main-chat-locationmsg-map_result_title"></h4>' +
      '            <p><span id="im-panel-main-chat-locationmsg-map_result_address"></span></p>' +
      "        </div>" +
      '        <a id="im-panel-main-chat-locationmsg-map_result_btn" class="location_result_btn" title="' +
      (that.usedForSelect
        ? "点击发送此位置！"
        : "在第3方地图产品中查看此位置！") +
      '" href="#" onclick="return false;">' +
      (that.usedForSelect
        ? '<img id="im-panel-main-chat-locationmsg-map_result_btn_send" class="send" src="../images/chatting_location_viewlocation_navigation_send_ico_nornal.png" />'
        : '                    <img id="im-panel-main-chat-locationmsg-map_result_btn_goto" class="goto" src="../images/chatting_location_viewlocation_navigation_with_ico_normal.png" />') +
      "        </a>" +
      "    </div>" +
      (that.usedForSelect
        ? ""
        : '   <a id="im-panel-main-chat-locationmsg-map_backToLocation" class="location_backto_btn" title="点击回到之前的位置！" href="#" onclick="return false;">  ' +
        '       <img src="../images/chatting_location_gps_black.png" />' +
        "   </a>") +
      "</div>";

    // 显示对话框
    RBChatDialogHelper.showDialog(
      that.title,
      "取消",
      "保存",
      bodyHTML,
      dialogId,
      null,
      null,
      false,
      null,
      "position: relative;padding: 0;max-height: 1000px;",
      false,
      false
    );

    // 初始化地图
    this.initMap();
    // 初始化事件处理
    this.initEventListeners(dialogId);
  };

  /**
   * 初始化地图相关。
   */
  RBChatMsgLocationDialog.prototype.initMap = function () {
    var that = this;

    // 初始化地图对象，加载地图
    var map = new AMap.Map("im-panel-main-chat-locationmsg-map_container", {
      resizeEnable: true
    });

    if (that.usedForSelect) {
      var $btnSendImg = $(
        "#im-panel-main-chat-locationmsg-map_result_btn_send"
      );
      //var $btnGotoImg = $("#im-panel-main-chat-locationmsg-map_result_btn_goto");
      var $centerPinImg = $("#im-panel-main-chat-locationmsg-map_centerpinimg");

      map.setZoom(14);
      // 左上角的地图按件
      map.addControl(new AMap.ToolBar({ visible: true }));

      // 以下代码的作用：获取并移动地图中心到当前位置（因为不像手机有GPS模块，电脑上只能用ip地址定位，常识来说显然会经常有较大误差）
      map.plugin("AMap.Geolocation", function () {
        var gotoLocalLocation = new AMap.Geolocation({
          // 是否使用高精度定位，默认：true
          enableHighAccuracy: true,
          // 设置定位超时时间，默认：无穷大
          timeout: 10000,
          // 定位按钮的停靠位置的偏移量，默认：Pixel(10, 20)
          buttonOffset: new AMap.Pixel(10, 110),
          //  定位成功后调整地图视野范围使定位位置及精度范围视野内可见，默认：false
          //                  zoomToAccuracy: true,
          //  定位按钮的排放位置,  RB表示右下
          buttonPosition: "RB"
        });

        // 显示右下角的“回到当前位置”高德控件
        map.addControl(gotoLocalLocation);

        // 获取并移动地图中心到当前位置
        // 请参考开发者手册：https://lbs.amap.com/api/javascript-api/reference/location#m_AMap.Geolocation
        gotoLocalLocation.getCurrentPosition(function (status, result) {
          if (status == "complete") {
            // data是具体的定位信息
            var addrComp = result.addressComponent;
            // isconsole && console.log(
            //   "[地图] 获取并移动到当前位置成功【OK】（中心点：" +
            //   map.getCenter() +
            //   "，省市区：" +
            //   (addrComp.province +
            //     "-" +
            //     addrComp.city +
            //     "-" +
            //     addrComp.district) +
            //   "）！"
            // );
          } else {
            // isconsole && console.log(
            //   "[地图] 获取并移动到当前位置失改【NO】（错误信息：" + error
            // );
          }
        });
      });

      var mapMovestart = function () {
        that.setLoadingInfo();
        $btnSendImg.attr(
          "src",
          "../images/chatting_location_viewlocation_navigation_send_ico_disable.png"
        );
        $centerPinImg.removeClass("locationmsg-map_center_pin_img_anim");
        that.currentLocationForSelect = null;
      };

      var mapMoveend = function () {
        // isconsole && console.log(
        //   "[地图] 地图移动结束！(中心位置现在是：" + map.getCenter() + ")"
        // );

        // 地理编码服务（请参考开发者手册：http://lbs.amap.com/api/javascript-api/guide/services/geocoder）
        var geocoder = new AMap.Geocoder({
          city: "010", // 当前城市默认设为北京，不设地话高德默认是：“全国”
          radius: 1000 // 范围，默认：500
        });

        function regeoCode() {
          // 获得地图中心点经纬度
          var lnglat = map.getCenter();

          // 逆向地理编码，查询经纬度对应的位置信息
          // 开发指南请参考：https://lbs.amap.com/api/javascript-api/guide/services/geocoder
          // 方法详细返回值：https://lbs.amap.com/api/javascript-api/reference/lnglat-to-address#m_AMap.Geocoder
          geocoder.getAddress(lnglat, function (status, result) {
            if (status === "complete" && result.regeocode) {
              var address = result.regeocode.formattedAddress;
              var addressComponent = result.regeocode.addressComponent;

              // isconsole && console.log(
              //   "[地图] 逆向地理编码查询到的地理位置(经度：" +
              //   lnglat.getLng() +
              //   ", 纬度：" +
              //   lnglat.getLat() +
              //   ")信息结果是：result.regeocode=" +
              //   JSON.stringify(result.regeocode)
              // );

              var title = addressComponent.building;
              if (RBChatUtils.isStringEmpty(title)) {
                title = addressComponent.neighborhood;
              }
              if (RBChatUtils.isStringEmpty(title)) {
                title =
                  (RBChatUtils.isStringEmpty(addressComponent.street)
                    ? ""
                    : addressComponent.street) +
                  (RBChatUtils.isStringEmpty(addressComponent.streetNumber)
                    ? ""
                    : addressComponent.streetNumber);
              }
              if (RBChatUtils.isStringEmpty(title)) {
                title = addressComponent.township;
              }
              if (RBChatUtils.isStringEmpty(title)) {
                title = "位置";
              }

              var content = address;
              if (RBChatUtils.isStringEmpty(content)) {
                content =
                  "经度：" + lnglat.getLng() + ", 纬度：" + lnglat.getLat();
              }

              that.setResultInfo(title, content);
              $btnSendImg.attr(
                "src",
                "../images/chatting_location_viewlocation_navigation_send_ico_nornal.png"
              );
              $centerPinImg.addClass("locationmsg-map_center_pin_img_anim");
              that.currentLocationForSelect = lnglat;
            } else if (status === "no_data") {
              that.setResultInfo(
                "提示: 位置信息不存在",
                "当前经纬度的位置信息已查询完成，但查无数据！"
              );
            } else {
              that.setResultInfo("提示: 位置信息查询失败", "原因是: " + result);
            }
          });
        }

        regeoCode();
      };

      // 地图移动事件处理，请参考开发者手册：https://lbs.amap.com/api/javascript-api/example/event/event-state
      map.on("movestart", mapMovestart);
      //          map.on('mapmove', mapMove);
      map.on("moveend", mapMoveend); // 添加动图移动事件
    } else {
      map.setZoom(16);
      map.addControl(new AMap.ToolBar({ visible: true }));

      if (that.locationMetaForView) {
        var lngLat = new AMap.LngLat(
          that.locationMetaForView.longitude,
          that.locationMetaForView.latitude,
          false
        );

        // 设置地图的中心点为位置消息中的数据
        map.setCenter(lngLat);

        // 自定义Marker的图标（见手册：https://lbs.amap.com/api/javascript-api/guide/overlays/marker）：
        var icon = new AMap.Icon({
          size: new AMap.Size(44, 82), // 实际图片的像素尺寸
          image:
            RBChatConfig.IM_SERVER_URL +
            "/images/chatting_location_current_pin_big_icon.png", // Icon的图像
          imageOffset: new AMap.Pixel(0, 0), // 图像相对展示区域的偏移量，适于雪碧图等
          imageSize: new AMap.Size(22, 41) // 地图上显示的真实尺寸（根据所设置的大小拉伸或压缩图片）
        });
        // 创建一个 Marker 实例：
        var marker = new AMap.Marker({
          position: lngLat, // 经纬度对象，也可以是经纬度构成的一维数组[116.39, 39.9]
          title: that.locationMetaForView.locationTitle,

          icon: icon,
          offset: new AMap.Pixel(-11, -41) // 设置点标记偏移量（为图标在地图上的显示尺寸，宽1/2、高全尺寸的偏移量）
        });
        // 将创建的点标记添加到已有的地图实例
        map.add(marker);

        // 显示位置信息
        that.setResultInfo(
          that.locationMetaForView.locationTitle,
          that.locationMetaForView.locationContent
        );

        // 为“回到原位置”添加事件处理
        var $backToBtn = $(
          "#im-panel-main-chat-locationmsg-map_backToLocation"
        );
        $backToBtn.click(function (event) {
          if (that.locationMetaForView) {
            map.setCenter(lngLat);
          }
        });
      }
    }
  };

  /**
   * 事件处理初始化。
   *
   * @param dialogId
   */
  RBChatMsgLocationDialog.prototype.initEventListeners = function (dialogId) {
    var that = this;
    var $btn = $("#im-panel-main-chat-locationmsg-map_result_btn");

    $btn.click(function (event) {
      if (that.usedForSelect) {
        if (that.currentLocationForSelect) {
          var fn_sucess_send = function () {
            // 关闭地图选择对话框
            RBChatDialogHelper.closeDialog(dialogId);
          };

          // 发出消息指令
          RBChatChattingContentPaneUI.doSendLocationMessage4IM(
            that.getResultInfoTitle(),
            that.getResultInfoContent(),
            that.currentLocationForSelect.getLng(),
            that.currentLocationForSelect.getLat(),
            fn_sucess_send
          );
        } else {
          RBChatToastHelper.showToast_WARN(
            "当前位置信息未就绪，请检查网络后再试！",
            null
          );
        }
      } else {
        // isconsole && console.log(
        //   "[地图] 马上进入第3方地图，locationMetaForView=" +
        //   JSON.stringify(that.locationMetaForView)
        // );

        // 在高德官方地图中显示此位置（详见开发者手册：https://lbs.amap.com/api/uri-api/gettingstarted）
        window.open(
          "https://uri.amap.com/marker?position=" +
          that.locationMetaForView.longitude +
          "," +
          that.locationMetaForView.latitude +
          "&name=" +
          that.locationMetaForView.locationTitle
        );
      }
    });
  };

  RBChatMsgLocationDialog.prototype.setLoadingInfo = function () {
    this.setResultInfo(
      "高德地图位置数据获取中",
      "可能会因网络原因产生延迟，请耐心等候 ..."
    );
  };

  RBChatMsgLocationDialog.prototype.setResultInfo = function (title, content) {
    $("#im-panel-main-chat-locationmsg-map_result_title").text(
      RBChatUtils.isStringEmpty(title) ? "位置" : title
    );
    $("#im-panel-main-chat-locationmsg-map_result_address").text(
      RBChatUtils.isStringEmpty(content) ? "没有具体的位置信息" : content
    );
  };

  RBChatMsgLocationDialog.prototype.getResultInfoTitle = function () {
    return $("#im-panel-main-chat-locationmsg-map_result_title").text();
  };

  RBChatMsgLocationDialog.prototype.getResultInfoContent = function () {
    return $("#im-panel-main-chat-locationmsg-map_result_address").text();
  };

  //RBChatMsgLocationDialog.prototype.getCurentLocation = function() {
  //    return this.currentLocationForSelect;
  //};

  // 注意：此处的参数是传递给 RBChatGroupMemberDialog 的构造函数的哦
  return new RBChatMsgLocationDialog(usedForSelect, locationMeta);
};
