window.campusModel={
  "tables": {
    "users": {
      "code": "users",
      "label": "用户",
      "theme": "people",
      "brief": "登录名、角色",
      "meaning": "管理员、学生和帮扶人共用登录身份。角色与启用标记控制权限。",
      "cols": {
        "id": {
          "code": "id",
          "type": "INT",
          "desc": "用户号",
          "options": "AUTO_INCREMENT PRIMARY KEY",
          "null": false,
          "keys": [
            "P"
          ]
        },
        "username": {
          "code": "username",
          "type": "VARCHAR(40)",
          "desc": "登录名",
          "options": "NOT NULL UNIQUE",
          "null": false,
          "keys": [
            "U"
          ]
        },
        "password_hash": {
          "code": "password_hash",
          "type": "VARCHAR(180)",
          "desc": "加盐密码哈希",
          "options": "NOT NULL",
          "null": false,
          "keys": []
        },
        "name": {
          "code": "name",
          "type": "VARCHAR(40)",
          "desc": "姓名",
          "options": "NOT NULL",
          "null": false,
          "keys": []
        },
        "role": {
          "code": "role",
          "type": "ENUM('admin','mentor','student')",
          "desc": "角色",
          "options": "NOT NULL",
          "null": false,
          "keys": []
        },
        "enabled": {
          "code": "enabled",
          "type": "BOOLEAN",
          "desc": "是否启用",
          "options": "NOT NULL DEFAULT TRUE",
          "null": false,
          "keys": []
        },
        "created_at": {
          "code": "created_at",
          "type": "DATETIME",
          "desc": "创建时间",
          "options": "NOT NULL DEFAULT CURRENT_TIMESTAMP",
          "null": false,
          "keys": []
        }
      },
      "pk": [
        "id"
      ],
      "uk": {
        "username": [
          "username"
        ]
      },
      "idx": {},
      "fks": {},
      "checks": []
    },
    "classes": {
      "code": "classes",
      "label": "行政班",
      "theme": "people",
      "brief": "班名、入学年",
      "meaning": "行政班是学生分组和统计的基础。",
      "cols": {
        "id": {
          "code": "id",
          "type": "INT",
          "desc": "班级号",
          "options": "AUTO_INCREMENT PRIMARY KEY",
          "null": false,
          "keys": [
            "P"
          ]
        },
        "name": {
          "code": "name",
          "type": "VARCHAR(60)",
          "desc": "班级名称",
          "options": "NOT NULL UNIQUE",
          "null": false,
          "keys": [
            "U"
          ]
        },
        "entry_year": {
          "code": "entry_year",
          "type": "SMALLINT",
          "desc": "入学年",
          "options": "NOT NULL",
          "null": false,
          "keys": []
        }
      },
      "pk": [
        "id"
      ],
      "uk": {
        "name": [
          "name"
        ]
      },
      "idx": {},
      "fks": {},
      "checks": []
    },
    "students": {
      "code": "students",
      "label": "学生",
      "theme": "people",
      "brief": "学号、班级",
      "meaning": "复用用户主键，每位学生具有唯一学号，归属一个行政班。",
      "cols": {
        "id": {
          "code": "id",
          "type": "INT",
          "desc": "学生用户号",
          "options": "PRIMARY KEY",
          "null": false,
          "keys": [
            "P",
            "F"
          ]
        },
        "student_no": {
          "code": "student_no",
          "type": "VARCHAR(20)",
          "desc": "学号",
          "options": "NOT NULL UNIQUE",
          "null": false,
          "keys": [
            "U"
          ]
        },
        "class_id": {
          "code": "class_id",
          "type": "INT",
          "desc": "班级号",
          "options": "NOT NULL",
          "null": false,
          "keys": [
            "F"
          ]
        }
      },
      "pk": [
        "id"
      ],
      "uk": {
        "student_no": [
          "student_no"
        ]
      },
      "idx": {},
      "fks": {
        "fk_student_user": {
          "name": "fk_student_user",
          "child": "students",
          "parent": "users",
          "local": [
            "id"
          ],
          "remote": [
            "id"
          ],
          "one": true
        },
        "fk_student_class": {
          "name": "fk_student_class",
          "child": "students",
          "parent": "classes",
          "local": [
            "class_id"
          ],
          "remote": [
            "id"
          ],
          "one": false
        }
      },
      "checks": []
    },
    "mentors": {
      "code": "mentors",
      "label": "帮扶人",
      "theme": "people",
      "brief": "帮扶人类型",
      "meaning": "复用用户主键，记录导师、学长或教师等类型。",
      "cols": {
        "id": {
          "code": "id",
          "type": "INT",
          "desc": "帮扶人用户号",
          "options": "PRIMARY KEY",
          "null": false,
          "keys": [
            "P",
            "F"
          ]
        },
        "title": {
          "code": "title",
          "type": "VARCHAR(30)",
          "desc": "帮扶人类型",
          "options": "NOT NULL",
          "null": false,
          "keys": []
        }
      },
      "pk": [
        "id"
      ],
      "uk": {},
      "idx": {},
      "fks": {
        "fk_mentor_user": {
          "name": "fk_mentor_user",
          "child": "mentors",
          "parent": "users",
          "local": [
            "id"
          ],
          "remote": [
            "id"
          ],
          "one": true
        }
      },
      "checks": []
    },
    "terms": {
      "code": "terms",
      "label": "学期",
      "theme": "metrics",
      "brief": "起止日期",
      "meaning": "当前学期标志为 1，历史学期为 NULL。唯一约束允许至多一个当前学期。",
      "cols": {
        "id": {
          "code": "id",
          "type": "INT",
          "desc": "学期号",
          "options": "AUTO_INCREMENT PRIMARY KEY",
          "null": false,
          "keys": [
            "P"
          ]
        },
        "name": {
          "code": "name",
          "type": "VARCHAR(40)",
          "desc": "学期名称",
          "options": "NOT NULL UNIQUE",
          "null": false,
          "keys": [
            "U"
          ]
        },
        "start_date": {
          "code": "start_date",
          "type": "DATE",
          "desc": "起始日期",
          "options": "NOT NULL",
          "null": false,
          "keys": []
        },
        "end_date": {
          "code": "end_date",
          "type": "DATE",
          "desc": "截止日期",
          "options": "NOT NULL",
          "null": false,
          "keys": []
        },
        "is_current": {
          "code": "is_current",
          "type": "BOOLEAN",
          "desc": "当前为1，归档为空",
          "options": "NULL UNIQUE",
          "null": true,
          "keys": [
            "U"
          ]
        }
      },
      "pk": [
        "id"
      ],
      "uk": {
        "name": [
          "name"
        ],
        "is_current": [
          "is_current"
        ]
      },
      "idx": {},
      "fks": {},
      "checks": [
        "start_date < end_date",
        "is_current = 1 OR is_current IS NULL"
      ]
    },
    "snapshots": {
      "code": "snapshots",
      "label": "指标快照",
      "theme": "metrics",
      "brief": "版本、四项指标",
      "meaning": "按学生和学期追加版本，记录 GPA、挂科数、学分完成率与出勤率。",
      "cols": {
        "id": {
          "code": "id",
          "type": "INT",
          "desc": "快照号",
          "options": "AUTO_INCREMENT PRIMARY KEY",
          "null": false,
          "keys": [
            "P",
            "U"
          ]
        },
        "term_id": {
          "code": "term_id",
          "type": "INT",
          "desc": "学期号",
          "options": "NOT NULL",
          "null": false,
          "keys": [
            "F",
            "U"
          ]
        },
        "student_id": {
          "code": "student_id",
          "type": "INT",
          "desc": "学生号",
          "options": "NOT NULL",
          "null": false,
          "keys": [
            "F",
            "U"
          ]
        },
        "version": {
          "code": "version",
          "type": "INT",
          "desc": "学期内版本号",
          "options": "NOT NULL",
          "null": false,
          "keys": [
            "U"
          ]
        },
        "gpa": {
          "code": "gpa",
          "type": "DECIMAL(3,2)",
          "desc": "平均绩点",
          "options": "NOT NULL",
          "null": false,
          "keys": []
        },
        "failed": {
          "code": "failed",
          "type": "SMALLINT",
          "desc": "挂科数",
          "options": "NOT NULL",
          "null": false,
          "keys": []
        },
        "credits": {
          "code": "credits",
          "type": "DECIMAL(5,2)",
          "desc": "学分完成率百分数",
          "options": "NOT NULL",
          "null": false,
          "keys": []
        },
        "attendance": {
          "code": "attendance",
          "type": "DECIMAL(5,2)",
          "desc": "出勤率百分数",
          "options": "NOT NULL",
          "null": false,
          "keys": []
        },
        "created_by": {
          "code": "created_by",
          "type": "INT",
          "desc": "录入人",
          "options": "NOT NULL",
          "null": false,
          "keys": [
            "F"
          ]
        },
        "created_at": {
          "code": "created_at",
          "type": "DATETIME",
          "desc": "采集时间",
          "options": "NOT NULL DEFAULT CURRENT_TIMESTAMP",
          "null": false,
          "keys": []
        }
      },
      "pk": [
        "id"
      ],
      "uk": {
        "uq_snapshot_version": [
          "term_id",
          "student_id",
          "version"
        ],
        "uq_snapshot_owner": [
          "id",
          "term_id",
          "student_id"
        ]
      },
      "idx": {},
      "fks": {
        "fk_snapshot_term": {
          "name": "fk_snapshot_term",
          "child": "snapshots",
          "parent": "terms",
          "local": [
            "term_id"
          ],
          "remote": [
            "id"
          ],
          "one": false
        },
        "fk_snapshot_student": {
          "name": "fk_snapshot_student",
          "child": "snapshots",
          "parent": "students",
          "local": [
            "student_id"
          ],
          "remote": [
            "id"
          ],
          "one": false
        },
        "fk_snapshot_author": {
          "name": "fk_snapshot_author",
          "child": "snapshots",
          "parent": "users",
          "local": [
            "created_by"
          ],
          "remote": [
            "id"
          ],
          "one": false
        }
      },
      "checks": [
        "version >= 1 AND gpa BETWEEN 0 AND 4 AND failed BETWEEN 0 AND 50",
        "credits BETWEEN 0 AND 100 AND attendance BETWEEN 0 AND 100"
      ]
    },
    "indicators": {
      "code": "indicators",
      "label": "指标字典",
      "theme": "metrics",
      "brief": "代码、单位",
      "meaning": "记录四种可用于条件比较的指标、单位和上限。",
      "cols": {
        "code": {
          "code": "code",
          "type": "VARCHAR(16)",
          "desc": "指标代码",
          "options": "PRIMARY KEY",
          "null": false,
          "keys": [
            "P"
          ]
        },
        "name": {
          "code": "name",
          "type": "VARCHAR(30)",
          "desc": "指标名称",
          "options": "NOT NULL UNIQUE",
          "null": false,
          "keys": [
            "U"
          ]
        },
        "max_value": {
          "code": "max_value",
          "type": "DECIMAL(5,2)",
          "desc": "上限",
          "options": "NOT NULL",
          "null": false,
          "keys": []
        },
        "unit": {
          "code": "unit",
          "type": "VARCHAR(8)",
          "desc": "单位",
          "options": "NOT NULL",
          "null": false,
          "keys": []
        }
      },
      "pk": [
        "code"
      ],
      "uk": {
        "name": [
          "name"
        ]
      },
      "idx": {},
      "fks": {},
      "checks": []
    },
    "levels": {
      "code": "levels",
      "label": "风险等级",
      "theme": "metrics",
      "brief": "等级号、名称",
      "meaning": "以数值 1、2、3 依次表示黄色、橙色、红色风险。",
      "cols": {
        "id": {
          "code": "id",
          "type": "TINYINT",
          "desc": "等级号",
          "options": "PRIMARY KEY",
          "null": false,
          "keys": [
            "P"
          ]
        },
        "name": {
          "code": "name",
          "type": "VARCHAR(20)",
          "desc": "风险等级名",
          "options": "NOT NULL UNIQUE",
          "null": false,
          "keys": [
            "U"
          ]
        }
      },
      "pk": [
        "id"
      ],
      "uk": {
        "name": [
          "name"
        ]
      },
      "idx": {},
      "fks": {},
      "checks": [
        "id BETWEEN 1 AND 3"
      ]
    },
    "rules": {
      "code": "rules",
      "label": "预警规则",
      "theme": "metrics",
      "brief": "组合方式、等级",
      "meaning": "一条启用规则按全部满足或任一满足组合条件，命中后给出风险级别。",
      "cols": {
        "id": {
          "code": "id",
          "type": "INT",
          "desc": "规则号",
          "options": "AUTO_INCREMENT PRIMARY KEY",
          "null": false,
          "keys": [
            "P"
          ]
        },
        "name": {
          "code": "name",
          "type": "VARCHAR(60)",
          "desc": "规则名称",
          "options": "NOT NULL UNIQUE",
          "null": false,
          "keys": [
            "U"
          ]
        },
        "level_id": {
          "code": "level_id",
          "type": "TINYINT",
          "desc": "命中等级",
          "options": "NOT NULL",
          "null": false,
          "keys": [
            "F"
          ]
        },
        "logic_mode": {
          "code": "logic_mode",
          "type": "ENUM('all','any')",
          "desc": "全部或任一",
          "options": "NOT NULL",
          "null": false,
          "keys": []
        },
        "enabled": {
          "code": "enabled",
          "type": "BOOLEAN",
          "desc": "是否启用",
          "options": "NOT NULL DEFAULT TRUE",
          "null": false,
          "keys": []
        },
        "updated_at": {
          "code": "updated_at",
          "type": "DATETIME",
          "desc": "修改时间",
          "options": "NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP",
          "null": false,
          "keys": []
        }
      },
      "pk": [
        "id"
      ],
      "uk": {
        "name": [
          "name"
        ]
      },
      "idx": {},
      "fks": {
        "fk_rule_level": {
          "name": "fk_rule_level",
          "child": "rules",
          "parent": "levels",
          "local": [
            "level_id"
          ],
          "remote": [
            "id"
          ],
          "one": false
        }
      },
      "checks": []
    },
    "rule_conditions": {
      "code": "rule_conditions",
      "label": "规则条件",
      "theme": "metrics",
      "brief": "比较符、阈值",
      "meaning": "将一项指标及其比较条件绑定到规则。同一规则不重复保存相同条件。",
      "cols": {
        "id": {
          "code": "id",
          "type": "INT",
          "desc": "条件号",
          "options": "AUTO_INCREMENT PRIMARY KEY",
          "null": false,
          "keys": [
            "P"
          ]
        },
        "rule_id": {
          "code": "rule_id",
          "type": "INT",
          "desc": "规则号",
          "options": "NOT NULL",
          "null": false,
          "keys": [
            "F",
            "U"
          ]
        },
        "metric": {
          "code": "metric",
          "type": "VARCHAR(16)",
          "desc": "指标代码",
          "options": "NOT NULL",
          "null": false,
          "keys": [
            "F",
            "U"
          ]
        },
        "op": {
          "code": "op",
          "type": "ENUM('<','<=','=','>=','>')",
          "desc": "比较符",
          "options": "NOT NULL",
          "null": false,
          "keys": [
            "U"
          ]
        },
        "threshold": {
          "code": "threshold",
          "type": "DECIMAL(5,2)",
          "desc": "阈值",
          "options": "NOT NULL",
          "null": false,
          "keys": [
            "U"
          ]
        }
      },
      "pk": [
        "id"
      ],
      "uk": {
        "uq_condition": [
          "rule_id",
          "metric",
          "op",
          "threshold"
        ]
      },
      "idx": {},
      "fks": {
        "fk_condition_rule": {
          "name": "fk_condition_rule",
          "child": "rule_conditions",
          "parent": "rules",
          "local": [
            "rule_id"
          ],
          "remote": [
            "id"
          ],
          "one": false
        },
        "fk_condition_metric": {
          "name": "fk_condition_metric",
          "child": "rule_conditions",
          "parent": "indicators",
          "local": [
            "metric"
          ],
          "remote": [
            "code"
          ],
          "one": false
        }
      },
      "checks": [
        "threshold BETWEEN 0 AND 100"
      ]
    },
    "scans": {
      "code": "scans",
      "label": "扫描批次",
      "theme": "alert",
      "brief": "时间、扫描人数",
      "meaning": "记录每次批量判定的发起人、学期、扫描人数、新增数和升级数。",
      "cols": {
        "id": {
          "code": "id",
          "type": "INT",
          "desc": "批次号",
          "options": "AUTO_INCREMENT PRIMARY KEY",
          "null": false,
          "keys": [
            "P"
          ]
        },
        "term_id": {
          "code": "term_id",
          "type": "INT",
          "desc": "学期号",
          "options": "NOT NULL",
          "null": false,
          "keys": [
            "F"
          ]
        },
        "created_by": {
          "code": "created_by",
          "type": "INT",
          "desc": "发起人",
          "options": "NOT NULL",
          "null": false,
          "keys": [
            "F"
          ]
        },
        "total": {
          "code": "total",
          "type": "INT",
          "desc": "扫描人数",
          "options": "NOT NULL DEFAULT 0",
          "null": false,
          "keys": []
        },
        "created": {
          "code": "created",
          "type": "INT",
          "desc": "新增数",
          "options": "NOT NULL DEFAULT 0",
          "null": false,
          "keys": []
        },
        "upgraded": {
          "code": "upgraded",
          "type": "INT",
          "desc": "升级数",
          "options": "NOT NULL DEFAULT 0",
          "null": false,
          "keys": []
        },
        "created_at": {
          "code": "created_at",
          "type": "DATETIME",
          "desc": "执行时间",
          "options": "NOT NULL DEFAULT CURRENT_TIMESTAMP",
          "null": false,
          "keys": []
        }
      },
      "pk": [
        "id"
      ],
      "uk": {},
      "idx": {},
      "fks": {
        "fk_scan_term": {
          "name": "fk_scan_term",
          "child": "scans",
          "parent": "terms",
          "local": [
            "term_id"
          ],
          "remote": [
            "id"
          ],
          "one": false
        },
        "fk_scan_author": {
          "name": "fk_scan_author",
          "child": "scans",
          "parent": "users",
          "local": [
            "created_by"
          ],
          "remote": [
            "id"
          ],
          "one": false
        }
      },
      "checks": [
        "created >= 0 AND upgraded >= 0 AND created + upgraded <= total"
      ]
    },
    "alerts": {
      "code": "alerts",
      "label": "预警单",
      "theme": "alert",
      "brief": "等级、处理状态",
      "meaning": "每名学生每学期至多一单。复合外键保证定级所用快照与学生、学期一致。",
      "cols": {
        "id": {
          "code": "id",
          "type": "INT",
          "desc": "预警号",
          "options": "AUTO_INCREMENT PRIMARY KEY",
          "null": false,
          "keys": [
            "P"
          ]
        },
        "student_id": {
          "code": "student_id",
          "type": "INT",
          "desc": "学生号",
          "options": "NOT NULL",
          "null": false,
          "keys": [
            "F",
            "U"
          ]
        },
        "term_id": {
          "code": "term_id",
          "type": "INT",
          "desc": "学期号",
          "options": "NOT NULL",
          "null": false,
          "keys": [
            "F",
            "U"
          ]
        },
        "level_id": {
          "code": "level_id",
          "type": "TINYINT",
          "desc": "当前等级",
          "options": "NOT NULL",
          "null": false,
          "keys": [
            "F"
          ]
        },
        "snapshot_id": {
          "code": "snapshot_id",
          "type": "INT",
          "desc": "定级快照号",
          "options": "NOT NULL",
          "null": false,
          "keys": [
            "F"
          ]
        },
        "status": {
          "code": "status",
          "type": "ENUM('pending','active','review','closed')",
          "desc": "处理状态",
          "options": "NOT NULL DEFAULT 'pending'",
          "null": false,
          "keys": [
            "I"
          ]
        },
        "reason": {
          "code": "reason",
          "type": "VARCHAR(500)",
          "desc": "预警原因",
          "options": "NOT NULL",
          "null": false,
          "keys": []
        },
        "created_at": {
          "code": "created_at",
          "type": "DATETIME",
          "desc": "预警时间",
          "options": "NOT NULL DEFAULT CURRENT_TIMESTAMP",
          "null": false,
          "keys": []
        },
        "updated_at": {
          "code": "updated_at",
          "type": "DATETIME",
          "desc": "更新时间",
          "options": "NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP",
          "null": false,
          "keys": [
            "I"
          ]
        },
        "closed_at": {
          "code": "closed_at",
          "type": "DATETIME",
          "desc": "解除时间",
          "options": "NULL",
          "null": true,
          "keys": []
        }
      },
      "pk": [
        "id"
      ],
      "uk": {
        "uq_alert_student_term": [
          "student_id",
          "term_id"
        ]
      },
      "idx": {
        "idx_alert_queue": [
          "status",
          "updated_at"
        ]
      },
      "fks": {
        "fk_alert_student": {
          "name": "fk_alert_student",
          "child": "alerts",
          "parent": "students",
          "local": [
            "student_id"
          ],
          "remote": [
            "id"
          ],
          "one": false
        },
        "fk_alert_term": {
          "name": "fk_alert_term",
          "child": "alerts",
          "parent": "terms",
          "local": [
            "term_id"
          ],
          "remote": [
            "id"
          ],
          "one": false
        },
        "fk_alert_level": {
          "name": "fk_alert_level",
          "child": "alerts",
          "parent": "levels",
          "local": [
            "level_id"
          ],
          "remote": [
            "id"
          ],
          "one": false
        },
        "fk_alert_snapshot": {
          "name": "fk_alert_snapshot",
          "child": "alerts",
          "parent": "snapshots",
          "local": [
            "snapshot_id",
            "term_id",
            "student_id"
          ],
          "remote": [
            "id",
            "term_id",
            "student_id"
          ],
          "one": true
        }
      },
      "checks": [
        "(status = 'closed') = (closed_at IS NOT NULL)"
      ]
    },
    "alert_matches": {
      "code": "alert_matches",
      "label": "命中依据",
      "theme": "alert",
      "brief": "规则及实测值",
      "meaning": "关联批次、规则、快照与预警单。证据保留当次规则内容，供事后复核。",
      "cols": {
        "id": {
          "code": "id",
          "type": "INT",
          "desc": "命中号",
          "options": "AUTO_INCREMENT PRIMARY KEY",
          "null": false,
          "keys": [
            "P"
          ]
        },
        "alert_id": {
          "code": "alert_id",
          "type": "INT",
          "desc": "预警号",
          "options": "NOT NULL",
          "null": false,
          "keys": [
            "F",
            "U"
          ]
        },
        "scan_id": {
          "code": "scan_id",
          "type": "INT",
          "desc": "批次号",
          "options": "NOT NULL",
          "null": false,
          "keys": [
            "F",
            "U"
          ]
        },
        "snapshot_id": {
          "code": "snapshot_id",
          "type": "INT",
          "desc": "依据快照号",
          "options": "NOT NULL",
          "null": false,
          "keys": [
            "F"
          ]
        },
        "rule_id": {
          "code": "rule_id",
          "type": "INT",
          "desc": "规则号",
          "options": "NOT NULL",
          "null": false,
          "keys": [
            "F",
            "U"
          ]
        },
        "evidence": {
          "code": "evidence",
          "type": "JSON",
          "desc": "当次规则与实测值",
          "options": "NOT NULL",
          "null": false,
          "keys": []
        }
      },
      "pk": [
        "id"
      ],
      "uk": {
        "uq_match": [
          "alert_id",
          "scan_id",
          "rule_id"
        ]
      },
      "idx": {},
      "fks": {
        "fk_hit_alert": {
          "name": "fk_hit_alert",
          "child": "alert_matches",
          "parent": "alerts",
          "local": [
            "alert_id"
          ],
          "remote": [
            "id"
          ],
          "one": false
        },
        "fk_hit_scan": {
          "name": "fk_hit_scan",
          "child": "alert_matches",
          "parent": "scans",
          "local": [
            "scan_id"
          ],
          "remote": [
            "id"
          ],
          "one": false
        },
        "fk_hit_snapshot": {
          "name": "fk_hit_snapshot",
          "child": "alert_matches",
          "parent": "snapshots",
          "local": [
            "snapshot_id"
          ],
          "remote": [
            "id"
          ],
          "one": false
        },
        "fk_hit_rule": {
          "name": "fk_hit_rule",
          "child": "alert_matches",
          "parent": "rules",
          "local": [
            "rule_id"
          ],
          "remote": [
            "id"
          ],
          "one": false
        }
      },
      "checks": []
    },
    "alert_events": {
      "code": "alert_events",
      "label": "预警事件",
      "theme": "alert",
      "brief": "操作人、详情",
      "meaning": "按发生时间记录单个预警案例的操作与说明。",
      "cols": {
        "id": {
          "code": "id",
          "type": "INT",
          "desc": "事件号",
          "options": "AUTO_INCREMENT PRIMARY KEY",
          "null": false,
          "keys": [
            "P"
          ]
        },
        "alert_id": {
          "code": "alert_id",
          "type": "INT",
          "desc": "预警号",
          "options": "NOT NULL",
          "null": false,
          "keys": [
            "F"
          ]
        },
        "actor_id": {
          "code": "actor_id",
          "type": "INT",
          "desc": "操作人",
          "options": "NOT NULL",
          "null": false,
          "keys": [
            "F"
          ]
        },
        "action": {
          "code": "action",
          "type": "VARCHAR(32)",
          "desc": "操作类型",
          "options": "NOT NULL",
          "null": false,
          "keys": []
        },
        "detail": {
          "code": "detail",
          "type": "VARCHAR(800)",
          "desc": "事件详情",
          "options": "NOT NULL",
          "null": false,
          "keys": []
        },
        "created_at": {
          "code": "created_at",
          "type": "DATETIME",
          "desc": "发生时间",
          "options": "NOT NULL DEFAULT CURRENT_TIMESTAMP",
          "null": false,
          "keys": []
        }
      },
      "pk": [
        "id"
      ],
      "uk": {},
      "idx": {},
      "fks": {
        "fk_event_alert": {
          "name": "fk_event_alert",
          "child": "alert_events",
          "parent": "alerts",
          "local": [
            "alert_id"
          ],
          "remote": [
            "id"
          ],
          "one": false
        },
        "fk_event_actor": {
          "name": "fk_event_actor",
          "child": "alert_events",
          "parent": "users",
          "local": [
            "actor_id"
          ],
          "remote": [
            "id"
          ],
          "one": false
        }
      },
      "checks": []
    },
    "measures": {
      "code": "measures",
      "label": "帮扶措施",
      "theme": "support",
      "brief": "措施名称",
      "meaning": "可在派发时选择的帮扶措施目录。",
      "cols": {
        "id": {
          "code": "id",
          "type": "INT",
          "desc": "措施号",
          "options": "AUTO_INCREMENT PRIMARY KEY",
          "null": false,
          "keys": [
            "P"
          ]
        },
        "name": {
          "code": "name",
          "type": "VARCHAR(60)",
          "desc": "措施名",
          "options": "NOT NULL UNIQUE",
          "null": false,
          "keys": [
            "U"
          ]
        }
      },
      "pk": [
        "id"
      ],
      "uk": {
        "name": [
          "name"
        ]
      },
      "idx": {},
      "fks": {},
      "checks": []
    },
    "assignments": {
      "code": "assignments",
      "label": "派发单",
      "theme": "support",
      "brief": "计划、截止日",
      "meaning": "一个预警单至多派发一次。派发单指定帮扶人、措施、计划和截止日期。",
      "cols": {
        "id": {
          "code": "id",
          "type": "INT",
          "desc": "派发号",
          "options": "AUTO_INCREMENT PRIMARY KEY",
          "null": false,
          "keys": [
            "P"
          ]
        },
        "alert_id": {
          "code": "alert_id",
          "type": "INT",
          "desc": "预警号",
          "options": "NOT NULL UNIQUE",
          "null": false,
          "keys": [
            "F",
            "U"
          ]
        },
        "mentor_id": {
          "code": "mentor_id",
          "type": "INT",
          "desc": "帮扶人",
          "options": "NOT NULL",
          "null": false,
          "keys": [
            "F"
          ]
        },
        "measure_id": {
          "code": "measure_id",
          "type": "INT",
          "desc": "措施号",
          "options": "NOT NULL",
          "null": false,
          "keys": [
            "F"
          ]
        },
        "assigned_by": {
          "code": "assigned_by",
          "type": "INT",
          "desc": "派发人",
          "options": "NOT NULL",
          "null": false,
          "keys": [
            "F"
          ]
        },
        "plan": {
          "code": "plan",
          "type": "VARCHAR(500)",
          "desc": "帮扶计划",
          "options": "NOT NULL",
          "null": false,
          "keys": []
        },
        "due_date": {
          "code": "due_date",
          "type": "DATE",
          "desc": "计划截止日",
          "options": "NOT NULL",
          "null": false,
          "keys": []
        },
        "created_at": {
          "code": "created_at",
          "type": "DATETIME",
          "desc": "派发时间",
          "options": "NOT NULL DEFAULT CURRENT_TIMESTAMP",
          "null": false,
          "keys": []
        }
      },
      "pk": [
        "id"
      ],
      "uk": {
        "alert_id": [
          "alert_id"
        ]
      },
      "idx": {},
      "fks": {
        "fk_assign_alert": {
          "name": "fk_assign_alert",
          "child": "assignments",
          "parent": "alerts",
          "local": [
            "alert_id"
          ],
          "remote": [
            "id"
          ],
          "one": true
        },
        "fk_assign_mentor": {
          "name": "fk_assign_mentor",
          "child": "assignments",
          "parent": "mentors",
          "local": [
            "mentor_id"
          ],
          "remote": [
            "id"
          ],
          "one": false
        },
        "fk_assign_measure": {
          "name": "fk_assign_measure",
          "child": "assignments",
          "parent": "measures",
          "local": [
            "measure_id"
          ],
          "remote": [
            "id"
          ],
          "one": false
        },
        "fk_assign_admin": {
          "name": "fk_assign_admin",
          "child": "assignments",
          "parent": "users",
          "local": [
            "assigned_by"
          ],
          "remote": [
            "id"
          ],
          "one": false
        }
      },
      "checks": []
    },
    "records": {
      "code": "records",
      "label": "跟踪记录",
      "theme": "support",
      "brief": "内容、进度",
      "meaning": "帮扶人追加的过程记录，每条记录包含当时的完成进度。",
      "cols": {
        "id": {
          "code": "id",
          "type": "INT",
          "desc": "记录号",
          "options": "AUTO_INCREMENT PRIMARY KEY",
          "null": false,
          "keys": [
            "P"
          ]
        },
        "assignment_id": {
          "code": "assignment_id",
          "type": "INT",
          "desc": "派发号",
          "options": "NOT NULL",
          "null": false,
          "keys": [
            "F"
          ]
        },
        "content": {
          "code": "content",
          "type": "VARCHAR(500)",
          "desc": "跟踪内容",
          "options": "NOT NULL",
          "null": false,
          "keys": []
        },
        "progress": {
          "code": "progress",
          "type": "TINYINT",
          "desc": "进度百分数",
          "options": "NOT NULL",
          "null": false,
          "keys": []
        },
        "created_at": {
          "code": "created_at",
          "type": "DATETIME",
          "desc": "记录时间",
          "options": "NOT NULL DEFAULT CURRENT_TIMESTAMP",
          "null": false,
          "keys": []
        }
      },
      "pk": [
        "id"
      ],
      "uk": {},
      "idx": {},
      "fks": {
        "fk_record_assignment": {
          "name": "fk_record_assignment",
          "child": "records",
          "parent": "assignments",
          "local": [
            "assignment_id"
          ],
          "remote": [
            "id"
          ],
          "one": false
        }
      },
      "checks": [
        "progress BETWEEN 0 AND 100"
      ]
    },
    "feedback": {
      "code": "feedback",
      "label": "学生反馈",
      "theme": "support",
      "brief": "内容、满意度",
      "meaning": "由被帮扶学生提交，评分范围为 1 到 5。",
      "cols": {
        "id": {
          "code": "id",
          "type": "INT",
          "desc": "反馈号",
          "options": "AUTO_INCREMENT PRIMARY KEY",
          "null": false,
          "keys": [
            "P"
          ]
        },
        "assignment_id": {
          "code": "assignment_id",
          "type": "INT",
          "desc": "派发号",
          "options": "NOT NULL",
          "null": false,
          "keys": [
            "F"
          ]
        },
        "content": {
          "code": "content",
          "type": "VARCHAR(500)",
          "desc": "反馈内容",
          "options": "NOT NULL",
          "null": false,
          "keys": []
        },
        "rating": {
          "code": "rating",
          "type": "TINYINT",
          "desc": "满意度",
          "options": "NOT NULL",
          "null": false,
          "keys": []
        },
        "created_at": {
          "code": "created_at",
          "type": "DATETIME",
          "desc": "提交时间",
          "options": "NOT NULL DEFAULT CURRENT_TIMESTAMP",
          "null": false,
          "keys": []
        }
      },
      "pk": [
        "id"
      ],
      "uk": {},
      "idx": {},
      "fks": {
        "fk_feedback_assignment": {
          "name": "fk_feedback_assignment",
          "child": "feedback",
          "parent": "assignments",
          "local": [
            "assignment_id"
          ],
          "remote": [
            "id"
          ],
          "one": false
        }
      },
      "checks": [
        "rating BETWEEN 1 AND 5"
      ]
    },
    "evaluations": {
      "code": "evaluations",
      "label": "效果评估",
      "theme": "support",
      "brief": "说明、评分",
      "meaning": "帮扶人申请解除预警时提交，驳回后可再次评估。",
      "cols": {
        "id": {
          "code": "id",
          "type": "INT",
          "desc": "评估号",
          "options": "AUTO_INCREMENT PRIMARY KEY",
          "null": false,
          "keys": [
            "P"
          ]
        },
        "assignment_id": {
          "code": "assignment_id",
          "type": "INT",
          "desc": "派发号",
          "options": "NOT NULL",
          "null": false,
          "keys": [
            "F"
          ]
        },
        "summary": {
          "code": "summary",
          "type": "VARCHAR(500)",
          "desc": "评估说明",
          "options": "NOT NULL",
          "null": false,
          "keys": []
        },
        "score": {
          "code": "score",
          "type": "TINYINT",
          "desc": "效果评分",
          "options": "NOT NULL",
          "null": false,
          "keys": []
        },
        "created_at": {
          "code": "created_at",
          "type": "DATETIME",
          "desc": "申请时间",
          "options": "NOT NULL DEFAULT CURRENT_TIMESTAMP",
          "null": false,
          "keys": []
        }
      },
      "pk": [
        "id"
      ],
      "uk": {},
      "idx": {},
      "fks": {
        "fk_eval_assignment": {
          "name": "fk_eval_assignment",
          "child": "evaluations",
          "parent": "assignments",
          "local": [
            "assignment_id"
          ],
          "remote": [
            "id"
          ],
          "one": false
        }
      },
      "checks": [
        "score BETWEEN 0 AND 100"
      ]
    },
    "reviews": {
      "code": "reviews",
      "label": "解除审批",
      "theme": "support",
      "brief": "决定、意见",
      "meaning": "每份评估至多对应一次审批，保留审批人、时间、决定和意见。",
      "cols": {
        "id": {
          "code": "id",
          "type": "INT",
          "desc": "审批号",
          "options": "AUTO_INCREMENT PRIMARY KEY",
          "null": false,
          "keys": [
            "P"
          ]
        },
        "evaluation_id": {
          "code": "evaluation_id",
          "type": "INT",
          "desc": "评估号",
          "options": "NOT NULL UNIQUE",
          "null": false,
          "keys": [
            "F",
            "U"
          ]
        },
        "reviewer_id": {
          "code": "reviewer_id",
          "type": "INT",
          "desc": "审批人",
          "options": "NOT NULL",
          "null": false,
          "keys": [
            "F"
          ]
        },
        "decision": {
          "code": "decision",
          "type": "ENUM('approve','reject')",
          "desc": "审批决定",
          "options": "NOT NULL",
          "null": false,
          "keys": []
        },
        "comment": {
          "code": "comment",
          "type": "VARCHAR(500)",
          "desc": "审批意见",
          "options": "NOT NULL",
          "null": false,
          "keys": []
        },
        "created_at": {
          "code": "created_at",
          "type": "DATETIME",
          "desc": "审批时间",
          "options": "NOT NULL DEFAULT CURRENT_TIMESTAMP",
          "null": false,
          "keys": []
        }
      },
      "pk": [
        "id"
      ],
      "uk": {
        "evaluation_id": [
          "evaluation_id"
        ]
      },
      "idx": {},
      "fks": {
        "fk_review_eval": {
          "name": "fk_review_eval",
          "child": "reviews",
          "parent": "evaluations",
          "local": [
            "evaluation_id"
          ],
          "remote": [
            "id"
          ],
          "one": true
        },
        "fk_review_admin": {
          "name": "fk_review_admin",
          "child": "reviews",
          "parent": "users",
          "local": [
            "reviewer_id"
          ],
          "remote": [
            "id"
          ],
          "one": false
        }
      },
      "checks": []
    },
    "notices": {
      "code": "notices",
      "label": "站内通知",
      "theme": "system",
      "brief": "收件人、标题",
      "meaning": "按用户保存预警相关消息，未读时已读时间为空。",
      "cols": {
        "id": {
          "code": "id",
          "type": "INT",
          "desc": "通知号",
          "options": "AUTO_INCREMENT PRIMARY KEY",
          "null": false,
          "keys": [
            "P"
          ]
        },
        "user_id": {
          "code": "user_id",
          "type": "INT",
          "desc": "收件人",
          "options": "NOT NULL",
          "null": false,
          "keys": [
            "F"
          ]
        },
        "alert_id": {
          "code": "alert_id",
          "type": "INT",
          "desc": "关联预警号",
          "options": "NOT NULL",
          "null": false,
          "keys": [
            "F"
          ]
        },
        "title": {
          "code": "title",
          "type": "VARCHAR(80)",
          "desc": "通知标题",
          "options": "NOT NULL",
          "null": false,
          "keys": []
        },
        "content": {
          "code": "content",
          "type": "VARCHAR(800)",
          "desc": "通知正文",
          "options": "NOT NULL",
          "null": false,
          "keys": []
        },
        "read_at": {
          "code": "read_at",
          "type": "DATETIME",
          "desc": "已读时间",
          "options": "NULL",
          "null": true,
          "keys": [
            "I"
          ]
        },
        "created_at": {
          "code": "created_at",
          "type": "DATETIME",
          "desc": "发送时间",
          "options": "NOT NULL DEFAULT CURRENT_TIMESTAMP",
          "null": false,
          "keys": [
            "I"
          ]
        }
      },
      "pk": [
        "id"
      ],
      "uk": {},
      "idx": {
        "idx_notice_read": [
          "read_at",
          "created_at"
        ]
      },
      "fks": {
        "fk_notice_user": {
          "name": "fk_notice_user",
          "child": "notices",
          "parent": "users",
          "local": [
            "user_id"
          ],
          "remote": [
            "id"
          ],
          "one": false
        },
        "fk_notice_alert": {
          "name": "fk_notice_alert",
          "child": "notices",
          "parent": "alerts",
          "local": [
            "alert_id"
          ],
          "remote": [
            "id"
          ],
          "one": false
        }
      },
      "checks": []
    },
    "audit_logs": {
      "code": "audit_logs",
      "label": "操作审计",
      "theme": "system",
      "brief": "操作、变更摘要",
      "meaning": "保留跨业务操作的执行人、发生时间和变更摘要。",
      "cols": {
        "id": {
          "code": "id",
          "type": "INT",
          "desc": "日志号",
          "options": "AUTO_INCREMENT PRIMARY KEY",
          "null": false,
          "keys": [
            "P"
          ]
        },
        "actor_id": {
          "code": "actor_id",
          "type": "INT",
          "desc": "操作人",
          "options": "NOT NULL",
          "null": false,
          "keys": [
            "F"
          ]
        },
        "action": {
          "code": "action",
          "type": "VARCHAR(60)",
          "desc": "操作名称",
          "options": "NOT NULL",
          "null": false,
          "keys": []
        },
        "detail": {
          "code": "detail",
          "type": "VARCHAR(800)",
          "desc": "变更摘要",
          "options": "NOT NULL",
          "null": false,
          "keys": []
        },
        "created_at": {
          "code": "created_at",
          "type": "DATETIME",
          "desc": "写入时间",
          "options": "NOT NULL DEFAULT CURRENT_TIMESTAMP",
          "null": false,
          "keys": []
        }
      },
      "pk": [
        "id"
      ],
      "uk": {},
      "idx": {},
      "fks": {
        "fk_audit_actor": {
          "name": "fk_audit_actor",
          "child": "audit_logs",
          "parent": "users",
          "local": [
            "actor_id"
          ],
          "remote": [
            "id"
          ],
          "one": false
        }
      },
      "checks": []
    },
    "sessions": {
      "code": "sessions",
      "label": "登录会话",
      "theme": "system",
      "brief": "令牌摘要、到期日",
      "meaning": "仅保存会话令牌的摘要，过期或失效后拒绝访问。",
      "cols": {
        "token_hash": {
          "code": "token_hash",
          "type": "CHAR(64)",
          "desc": "会话令牌摘要",
          "options": "PRIMARY KEY",
          "null": false,
          "keys": [
            "P"
          ]
        },
        "user_id": {
          "code": "user_id",
          "type": "INT",
          "desc": "用户号",
          "options": "NOT NULL",
          "null": false,
          "keys": [
            "F"
          ]
        },
        "expires_at": {
          "code": "expires_at",
          "type": "DATETIME",
          "desc": "过期时间",
          "options": "NOT NULL",
          "null": false,
          "keys": [
            "I"
          ]
        }
      },
      "pk": [
        "token_hash"
      ],
      "uk": {},
      "idx": {
        "idx_session_expiry": [
          "expires_at"
        ]
      },
      "fks": {
        "fk_session_user": {
          "name": "fk_session_user",
          "child": "sessions",
          "parent": "users",
          "local": [
            "user_id"
          ],
          "remote": [
            "id"
          ],
          "one": false
        }
      },
      "checks": []
    }
  },
  "relations": {
    "fk_student_user": {
      "name": "fk_student_user",
      "child": "students",
      "parent": "users",
      "local": [
        "id"
      ],
      "remote": [
        "id"
      ],
      "one": true
    },
    "fk_student_class": {
      "name": "fk_student_class",
      "child": "students",
      "parent": "classes",
      "local": [
        "class_id"
      ],
      "remote": [
        "id"
      ],
      "one": false
    },
    "fk_mentor_user": {
      "name": "fk_mentor_user",
      "child": "mentors",
      "parent": "users",
      "local": [
        "id"
      ],
      "remote": [
        "id"
      ],
      "one": true
    },
    "fk_snapshot_term": {
      "name": "fk_snapshot_term",
      "child": "snapshots",
      "parent": "terms",
      "local": [
        "term_id"
      ],
      "remote": [
        "id"
      ],
      "one": false
    },
    "fk_snapshot_student": {
      "name": "fk_snapshot_student",
      "child": "snapshots",
      "parent": "students",
      "local": [
        "student_id"
      ],
      "remote": [
        "id"
      ],
      "one": false
    },
    "fk_snapshot_author": {
      "name": "fk_snapshot_author",
      "child": "snapshots",
      "parent": "users",
      "local": [
        "created_by"
      ],
      "remote": [
        "id"
      ],
      "one": false
    },
    "fk_rule_level": {
      "name": "fk_rule_level",
      "child": "rules",
      "parent": "levels",
      "local": [
        "level_id"
      ],
      "remote": [
        "id"
      ],
      "one": false
    },
    "fk_condition_rule": {
      "name": "fk_condition_rule",
      "child": "rule_conditions",
      "parent": "rules",
      "local": [
        "rule_id"
      ],
      "remote": [
        "id"
      ],
      "one": false
    },
    "fk_condition_metric": {
      "name": "fk_condition_metric",
      "child": "rule_conditions",
      "parent": "indicators",
      "local": [
        "metric"
      ],
      "remote": [
        "code"
      ],
      "one": false
    },
    "fk_scan_term": {
      "name": "fk_scan_term",
      "child": "scans",
      "parent": "terms",
      "local": [
        "term_id"
      ],
      "remote": [
        "id"
      ],
      "one": false
    },
    "fk_scan_author": {
      "name": "fk_scan_author",
      "child": "scans",
      "parent": "users",
      "local": [
        "created_by"
      ],
      "remote": [
        "id"
      ],
      "one": false
    },
    "fk_alert_student": {
      "name": "fk_alert_student",
      "child": "alerts",
      "parent": "students",
      "local": [
        "student_id"
      ],
      "remote": [
        "id"
      ],
      "one": false
    },
    "fk_alert_term": {
      "name": "fk_alert_term",
      "child": "alerts",
      "parent": "terms",
      "local": [
        "term_id"
      ],
      "remote": [
        "id"
      ],
      "one": false
    },
    "fk_alert_level": {
      "name": "fk_alert_level",
      "child": "alerts",
      "parent": "levels",
      "local": [
        "level_id"
      ],
      "remote": [
        "id"
      ],
      "one": false
    },
    "fk_alert_snapshot": {
      "name": "fk_alert_snapshot",
      "child": "alerts",
      "parent": "snapshots",
      "local": [
        "snapshot_id",
        "term_id",
        "student_id"
      ],
      "remote": [
        "id",
        "term_id",
        "student_id"
      ],
      "one": true
    },
    "fk_hit_alert": {
      "name": "fk_hit_alert",
      "child": "alert_matches",
      "parent": "alerts",
      "local": [
        "alert_id"
      ],
      "remote": [
        "id"
      ],
      "one": false
    },
    "fk_hit_scan": {
      "name": "fk_hit_scan",
      "child": "alert_matches",
      "parent": "scans",
      "local": [
        "scan_id"
      ],
      "remote": [
        "id"
      ],
      "one": false
    },
    "fk_hit_snapshot": {
      "name": "fk_hit_snapshot",
      "child": "alert_matches",
      "parent": "snapshots",
      "local": [
        "snapshot_id"
      ],
      "remote": [
        "id"
      ],
      "one": false
    },
    "fk_hit_rule": {
      "name": "fk_hit_rule",
      "child": "alert_matches",
      "parent": "rules",
      "local": [
        "rule_id"
      ],
      "remote": [
        "id"
      ],
      "one": false
    },
    "fk_event_alert": {
      "name": "fk_event_alert",
      "child": "alert_events",
      "parent": "alerts",
      "local": [
        "alert_id"
      ],
      "remote": [
        "id"
      ],
      "one": false
    },
    "fk_event_actor": {
      "name": "fk_event_actor",
      "child": "alert_events",
      "parent": "users",
      "local": [
        "actor_id"
      ],
      "remote": [
        "id"
      ],
      "one": false
    },
    "fk_assign_alert": {
      "name": "fk_assign_alert",
      "child": "assignments",
      "parent": "alerts",
      "local": [
        "alert_id"
      ],
      "remote": [
        "id"
      ],
      "one": true
    },
    "fk_assign_mentor": {
      "name": "fk_assign_mentor",
      "child": "assignments",
      "parent": "mentors",
      "local": [
        "mentor_id"
      ],
      "remote": [
        "id"
      ],
      "one": false
    },
    "fk_assign_measure": {
      "name": "fk_assign_measure",
      "child": "assignments",
      "parent": "measures",
      "local": [
        "measure_id"
      ],
      "remote": [
        "id"
      ],
      "one": false
    },
    "fk_assign_admin": {
      "name": "fk_assign_admin",
      "child": "assignments",
      "parent": "users",
      "local": [
        "assigned_by"
      ],
      "remote": [
        "id"
      ],
      "one": false
    },
    "fk_record_assignment": {
      "name": "fk_record_assignment",
      "child": "records",
      "parent": "assignments",
      "local": [
        "assignment_id"
      ],
      "remote": [
        "id"
      ],
      "one": false
    },
    "fk_feedback_assignment": {
      "name": "fk_feedback_assignment",
      "child": "feedback",
      "parent": "assignments",
      "local": [
        "assignment_id"
      ],
      "remote": [
        "id"
      ],
      "one": false
    },
    "fk_eval_assignment": {
      "name": "fk_eval_assignment",
      "child": "evaluations",
      "parent": "assignments",
      "local": [
        "assignment_id"
      ],
      "remote": [
        "id"
      ],
      "one": false
    },
    "fk_review_eval": {
      "name": "fk_review_eval",
      "child": "reviews",
      "parent": "evaluations",
      "local": [
        "evaluation_id"
      ],
      "remote": [
        "id"
      ],
      "one": true
    },
    "fk_review_admin": {
      "name": "fk_review_admin",
      "child": "reviews",
      "parent": "users",
      "local": [
        "reviewer_id"
      ],
      "remote": [
        "id"
      ],
      "one": false
    },
    "fk_notice_user": {
      "name": "fk_notice_user",
      "child": "notices",
      "parent": "users",
      "local": [
        "user_id"
      ],
      "remote": [
        "id"
      ],
      "one": false
    },
    "fk_notice_alert": {
      "name": "fk_notice_alert",
      "child": "notices",
      "parent": "alerts",
      "local": [
        "alert_id"
      ],
      "remote": [
        "id"
      ],
      "one": false
    },
    "fk_audit_actor": {
      "name": "fk_audit_actor",
      "child": "audit_logs",
      "parent": "users",
      "local": [
        "actor_id"
      ],
      "remote": [
        "id"
      ],
      "one": false
    },
    "fk_session_user": {
      "name": "fk_session_user",
      "child": "sessions",
      "parent": "users",
      "local": [
        "user_id"
      ],
      "remote": [
        "id"
      ],
      "one": false
    }
  },
  "themes": {
    "people": [
      "用户与组织",
      "#22569D",
      "#EAF3FF",
      "#83ACD9"
    ],
    "metrics": [
      "指标与规则",
      "#006C65",
      "#E6F6F1",
      "#58AB9E"
    ],
    "alert": [
      "学业预警",
      "#A04916",
      "#FFF2E6",
      "#D49C65"
    ],
    "support": [
      "帮扶与审批",
      "#6042A2",
      "#F3EEFF",
      "#A58ED0"
    ],
    "system": [
      "消息与审计",
      "#3F566C",
      "#F0F4F8",
      "#9AAEBF"
    ]
  },
  "figures": {
    "CDM": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"2130\" height=\"1564\" viewBox=\"0 0 2130 1564\">\n<rect x=\"0\" y=\"0\" width=\"2130\" height=\"1564\" rx=\"0\" fill=\"#FFFFFF\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"54\" y=\"54\" fill=\"#162F45\" font-size=\"34\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">学业预警与帮扶平台</text>\n<text x=\"54\" y=\"96\" fill=\"#49647A\" font-size=\"23\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">概念数据模型   CDM     /     23 个实体，34 条联系</text>\n<circle cx=\"766\" cy=\"42\" r=\"8\" fill=\"#22569D\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"784\" y=\"50\" fill=\"#22569D\" font-size=\"23\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">用户与组织</text>\n<circle cx=\"970\" cy=\"42\" r=\"8\" fill=\"#006C65\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"988\" y=\"50\" fill=\"#006C65\" font-size=\"23\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">指标与规则</text>\n<circle cx=\"1174\" cy=\"42\" r=\"8\" fill=\"#A04916\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"1192\" y=\"50\" fill=\"#A04916\" font-size=\"23\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">学业预警</text>\n<circle cx=\"1378\" cy=\"42\" r=\"8\" fill=\"#6042A2\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"1396\" y=\"50\" fill=\"#6042A2\" font-size=\"23\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">帮扶与审批</text>\n<circle cx=\"1582\" cy=\"42\" r=\"8\" fill=\"#3F566C\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"1600\" y=\"50\" fill=\"#3F566C\" font-size=\"23\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">消息与审计</text>\n<polyline points=\"54,116 2076,116\" stroke=\"#DCE5ED\" stroke-width=\"2\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<g id=\"relation-fk_scan_author\" data-from=\"users\" data-to=\"scans\"><title>fk_scan_author   users → scans</title>\n<polyline points=\"1079.54,284 1079.54,167 224,167 224,284\" stroke=\"#FFFFFF\" stroke-width=\"11\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"1079.54,284 1079.54,167 224,167 224,284\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"1071.54,276 1087.54,276\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"1071.54,269 1087.54,269\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"216,284 224,270 232,284\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<circle cx=\"224\" cy=\"263\" r=\"5.5\" fill=\"#FFFFFF\" stroke=\"#526B80\" stroke-width=\"2.5\"/>\n</g>\n<g id=\"relation-fk_snapshot_author\" data-from=\"users\" data-to=\"snapshots\"><title>fk_snapshot_author   users → snapshots</title>\n<polyline points=\"1014.5,312.5 964.88,312.5 964.88,230 518,230 518,584\" stroke=\"#FFFFFF\" stroke-width=\"11\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"1014.5,312.5 964.88,312.5 964.88,230 518,230 518,584\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"1006.5,320.5 1006.5,304.5\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"999.5,320.5 999.5,304.5\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"510,584 518,570 526,584\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<circle cx=\"518\" cy=\"563\" r=\"5.5\" fill=\"#FFFFFF\" stroke=\"#526B80\" stroke-width=\"2.5\"/>\n</g>\n<g id=\"relation-fk_student_user\" data-from=\"users\" data-to=\"students\"><title>fk_student_user   users → students</title>\n<polyline points=\"1014.5,351.5 964.88,351.5 964.88,479 844.34,479 844.34,584\" stroke=\"#FFFFFF\" stroke-width=\"11\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"1014.5,351.5 964.88,351.5 964.88,479 844.34,479 844.34,584\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"1006.5,359.5 1006.5,343.5\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"999.5,359.5 999.5,343.5\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"836.34,576 852.34,576\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<circle cx=\"844.34\" cy=\"563\" r=\"5.5\" fill=\"#FFFFFF\" stroke=\"#526B80\" stroke-width=\"2.5\"/>\n</g>\n<g id=\"relation-fk_student_class\" data-from=\"classes\" data-to=\"students\"><title>fk_student_class   classes → students</title>\n<polyline points=\"779.66,380 779.66,584\" stroke=\"#FFFFFF\" stroke-width=\"11\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"779.66,380 779.66,584\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"787.66,388 771.66,388\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"787.66,395 771.66,395\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"771.66,584 779.66,570 787.66,584\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<circle cx=\"779.66\" cy=\"563\" r=\"5.5\" fill=\"#FFFFFF\" stroke=\"#526B80\" stroke-width=\"2.5\"/>\n</g>\n<g id=\"relation-fk_audit_actor\" data-from=\"users\" data-to=\"audit_logs\"><title>fk_audit_actor   users → audit_logs</title>\n<polyline points=\"1197.5,312.5 1308.5,312.5\" stroke=\"#FFFFFF\" stroke-width=\"11\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"1197.5,312.5 1308.5,312.5\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"1205.5,304.5 1205.5,320.5\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"1212.5,304.5 1212.5,320.5\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"1308.5,320.5 1294.5,312.5 1308.5,304.5\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<circle cx=\"1287.5\" cy=\"312.5\" r=\"5.5\" fill=\"#FFFFFF\" stroke=\"#526B80\" stroke-width=\"2.5\"/>\n</g>\n<g id=\"relation-fk_session_user\" data-from=\"users\" data-to=\"sessions\"><title>fk_session_user   users → sessions</title>\n<polyline points=\"1182.44,284 1182.44,230 1694,230 1694,284\" stroke=\"#FFFFFF\" stroke-width=\"11\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"1182.44,284 1182.44,230 1694,230 1694,284\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"1174.44,276 1190.44,276\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"1174.44,269 1190.44,269\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"1686,284 1694,270 1702,284\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<circle cx=\"1694\" cy=\"263\" r=\"5.5\" fill=\"#FFFFFF\" stroke=\"#526B80\" stroke-width=\"2.5\"/>\n</g>\n<g id=\"relation-fk_review_admin\" data-from=\"users\" data-to=\"reviews\"><title>fk_review_admin   users → reviews</title>\n<polyline points=\"1132.46,284 1132.46,167 1988,167 1988,584\" stroke=\"#FFFFFF\" stroke-width=\"11\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"1132.46,284 1132.46,167 1988,167 1988,584\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"1124.46,276 1140.46,276\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"1124.46,269 1140.46,269\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"1980,584 1988,570 1996,584\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<circle cx=\"1988\" cy=\"563\" r=\"5.5\" fill=\"#FFFFFF\" stroke=\"#526B80\" stroke-width=\"2.5\"/>\n</g>\n<g id=\"relation-fk_mentor_user\" data-from=\"users\" data-to=\"mentors\"><title>fk_mentor_user   users → mentors</title>\n<polyline points=\"1197.5,351.5 1255.94,351.5 1255.94,428 1694,428 1694,584\" stroke=\"#FFFFFF\" stroke-width=\"11\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"1197.5,351.5 1255.94,351.5 1255.94,428 1694,428 1694,584\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"1205.5,343.5 1205.5,359.5\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"1212.5,343.5 1212.5,359.5\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"1686,576 1702,576\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<circle cx=\"1694\" cy=\"563\" r=\"5.5\" fill=\"#FFFFFF\" stroke=\"#526B80\" stroke-width=\"2.5\"/>\n</g>\n<g id=\"relation-fk_assign_admin\" data-from=\"users\" data-to=\"assignments\"><title>fk_assign_admin   users → assignments</title>\n<polyline points=\"1164.8,380 1164.8,473 1547,473 1547,776 1638.14,776 1638.14,884\" stroke=\"#FFFFFF\" stroke-width=\"11\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"1164.8,380 1164.8,473 1547,473 1547,776 1638.14,776 1638.14,884\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"1172.8,388 1156.8,388\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"1172.8,395 1156.8,395\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"1630.14,884 1638.14,870 1646.14,884\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<circle cx=\"1638.14\" cy=\"863\" r=\"5.5\" fill=\"#FFFFFF\" stroke=\"#526B80\" stroke-width=\"2.5\"/>\n</g>\n<g id=\"relation-fk_notice_user\" data-from=\"users\" data-to=\"notices\"><title>fk_notice_user   users → notices</title>\n<polyline points=\"1106,380 1106,522.5 1400,522.5 1400,584\" stroke=\"#FFFFFF\" stroke-width=\"11\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"1106,380 1106,522.5 1400,522.5 1400,584\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"1114,388 1098,388\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"1114,395 1098,395\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"1392,584 1400,570 1408,584\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<circle cx=\"1400\" cy=\"563\" r=\"5.5\" fill=\"#FFFFFF\" stroke=\"#526B80\" stroke-width=\"2.5\"/>\n</g>\n<g id=\"relation-fk_event_actor\" data-from=\"users\" data-to=\"alert_events\"><title>fk_event_actor   users → alert_events</title>\n<polyline points=\"1047.2,380 1047.2,584\" stroke=\"#FFFFFF\" stroke-width=\"11\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"1047.2,380 1047.2,584\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"1055.2,388 1039.2,388\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"1055.2,395 1039.2,395\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"1039.2,584 1047.2,570 1055.2,584\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<circle cx=\"1047.2\" cy=\"563\" r=\"5.5\" fill=\"#FFFFFF\" stroke=\"#526B80\" stroke-width=\"2.5\"/>\n</g>\n<g id=\"relation-fk_scan_term\" data-from=\"terms\" data-to=\"scans\"><title>fk_scan_term   terms → scans</title>\n<polyline points=\"224,584 224,380\" stroke=\"#FFFFFF\" stroke-width=\"11\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"224,584 224,380\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"216,576 232,576\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"216,569 232,569\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"232,380 224,394 216,380\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<circle cx=\"224\" cy=\"401\" r=\"5.5\" fill=\"#FFFFFF\" stroke=\"#526B80\" stroke-width=\"2.5\"/>\n</g>\n<g id=\"relation-fk_hit_scan\" data-from=\"scans\" data-to=\"alert_matches\"><title>fk_hit_scan   scans → alert_matches</title>\n<polyline points=\"132.5,332 62.3,332 62.3,932 132.5,932\" stroke=\"#FFFFFF\" stroke-width=\"11\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"132.5,332 62.3,332 62.3,932 132.5,932\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"124.5,340 124.5,324\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"117.5,340 117.5,324\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"132.5,940 118.5,932 132.5,924\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<circle cx=\"111.5\" cy=\"932\" r=\"5.5\" fill=\"#FFFFFF\" stroke=\"#526B80\" stroke-width=\"2.5\"/>\n</g>\n<g id=\"relation-fk_snapshot_term\" data-from=\"terms\" data-to=\"snapshots\"><title>fk_snapshot_term   terms → snapshots</title>\n<polyline points=\"315.5,632 426.5,632\" stroke=\"#FFFFFF\" stroke-width=\"11\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"315.5,632 426.5,632\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"323.5,624 323.5,640\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"330.5,624 330.5,640\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"426.5,640 412.5,632 426.5,624\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<circle cx=\"405.5\" cy=\"632\" r=\"5.5\" fill=\"#FFFFFF\" stroke=\"#526B80\" stroke-width=\"2.5\"/>\n</g>\n<g id=\"relation-fk_alert_term\" data-from=\"terms\" data-to=\"alerts\"><title>fk_alert_term   terms → alerts</title>\n<polyline points=\"224,680 224,824 744.38,824 744.38,884\" stroke=\"#FFFFFF\" stroke-width=\"11\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"224,680 224,824 744.38,824 744.38,884\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"232,688 216,688\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"232,695 216,695\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"736.38,884 744.38,870 752.38,884\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<circle cx=\"744.38\" cy=\"863\" r=\"5.5\" fill=\"#FFFFFF\" stroke=\"#526B80\" stroke-width=\"2.5\"/>\n</g>\n<g id=\"relation-fk_alert_snapshot\" data-from=\"snapshots\" data-to=\"alerts\"><title>fk_alert_snapshot   snapshots → alerts</title>\n<polyline points=\"556.22,680 556.22,761 791.42,761 791.42,884\" stroke=\"#FFFFFF\" stroke-width=\"11\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"556.22,680 556.22,761 791.42,761 791.42,884\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"564.22,688 548.22,688\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"564.22,695 548.22,695\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"783.42,876 799.42,876\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<circle cx=\"791.42\" cy=\"863\" r=\"5.5\" fill=\"#FFFFFF\" stroke=\"#526B80\" stroke-width=\"2.5\"/>\n</g>\n<g id=\"relation-fk_hit_snapshot\" data-from=\"snapshots\" data-to=\"alert_matches\"><title>fk_hit_snapshot   snapshots → alert_matches</title>\n<polyline points=\"479.78,680 479.78,911 315.5,911\" stroke=\"#FFFFFF\" stroke-width=\"11\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"479.78,680 479.78,911 315.5,911\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"487.78,688 471.78,688\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"487.78,695 471.78,695\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"315.5,903 329.5,911 315.5,919\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<circle cx=\"336.5\" cy=\"911\" r=\"5.5\" fill=\"#FFFFFF\" stroke=\"#526B80\" stroke-width=\"2.5\"/>\n</g>\n<g id=\"relation-fk_snapshot_student\" data-from=\"students\" data-to=\"snapshots\"><title>fk_snapshot_student   students → snapshots</title>\n<polyline points=\"720.5,632 609.5,632\" stroke=\"#FFFFFF\" stroke-width=\"11\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"720.5,632 609.5,632\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"712.5,640 712.5,624\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"705.5,640 705.5,624\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"609.5,624 623.5,632 609.5,640\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<circle cx=\"630.5\" cy=\"632\" r=\"5.5\" fill=\"#FFFFFF\" stroke=\"#526B80\" stroke-width=\"2.5\"/>\n</g>\n<g id=\"relation-fk_alert_student\" data-from=\"students\" data-to=\"alerts\"><title>fk_alert_student   students → alerts</title>\n<polyline points=\"838.46,680 838.46,884\" stroke=\"#FFFFFF\" stroke-width=\"11\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"838.46,680 838.46,884\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"846.46,688 830.46,688\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"846.46,695 830.46,695\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"830.46,884 838.46,870 846.46,884\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<circle cx=\"838.46\" cy=\"863\" r=\"5.5\" fill=\"#FFFFFF\" stroke=\"#526B80\" stroke-width=\"2.5\"/>\n</g>\n<g id=\"relation-fk_event_alert\" data-from=\"alerts\" data-to=\"alert_events\"><title>fk_event_alert   alerts → alert_events</title>\n<polyline points=\"885.5,884 885.5,761 1047.2,761 1047.2,680\" stroke=\"#FFFFFF\" stroke-width=\"11\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"885.5,884 885.5,761 1047.2,761 1047.2,680\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"877.5,876 893.5,876\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"877.5,869 893.5,869\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"1055.2,680 1047.2,694 1039.2,680\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<circle cx=\"1047.2\" cy=\"701\" r=\"5.5\" fill=\"#FFFFFF\" stroke=\"#526B80\" stroke-width=\"2.5\"/>\n</g>\n<g id=\"relation-fk_notice_alert\" data-from=\"alerts\" data-to=\"notices\"><title>fk_notice_alert   alerts → notices</title>\n<polyline points=\"903.5,911 1400,911 1400,680\" stroke=\"#FFFFFF\" stroke-width=\"11\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"903.5,911 1400,911 1400,680\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"911.5,903 911.5,919\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"918.5,903 918.5,919\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"1408,680 1400,694 1392,680\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<circle cx=\"1400\" cy=\"701\" r=\"5.5\" fill=\"#FFFFFF\" stroke=\"#526B80\" stroke-width=\"2.5\"/>\n</g>\n<g id=\"relation-fk_assign_alert\" data-from=\"alerts\" data-to=\"assignments\"><title>fk_assign_alert   alerts → assignments</title>\n<polyline points=\"903.5,953 1602.5,953\" stroke=\"#FFFFFF\" stroke-width=\"11\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"903.5,953 1602.5,953\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"911.5,945 911.5,961\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"918.5,945 918.5,961\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"1594.5,961 1594.5,945\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<circle cx=\"1581.5\" cy=\"953\" r=\"5.5\" fill=\"#FFFFFF\" stroke=\"#526B80\" stroke-width=\"2.5\"/>\n</g>\n<g id=\"relation-fk_hit_alert\" data-from=\"alerts\" data-to=\"alert_matches\"><title>fk_hit_alert   alerts → alert_matches</title>\n<polyline points=\"720.5,953 315.5,953\" stroke=\"#FFFFFF\" stroke-width=\"11\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"720.5,953 315.5,953\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"712.5,961 712.5,945\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"705.5,961 705.5,945\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"315.5,945 329.5,953 315.5,961\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<circle cx=\"336.5\" cy=\"953\" r=\"5.5\" fill=\"#FFFFFF\" stroke=\"#526B80\" stroke-width=\"2.5\"/>\n</g>\n<g id=\"relation-fk_alert_level\" data-from=\"levels\" data-to=\"alerts\"><title>fk_alert_level   levels → alerts</title>\n<polyline points=\"609.5,1196 812,1196 812,980\" stroke=\"#FFFFFF\" stroke-width=\"11\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"609.5,1196 812,1196 812,980\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"617.5,1188 617.5,1204\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"624.5,1188 624.5,1204\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"820,980 812,994 804,980\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<circle cx=\"812\" cy=\"1001\" r=\"5.5\" fill=\"#FFFFFF\" stroke=\"#526B80\" stroke-width=\"2.5\"/>\n</g>\n<g id=\"relation-fk_rule_level\" data-from=\"levels\" data-to=\"rules\"><title>fk_rule_level   levels → rules</title>\n<polyline points=\"426.5,1196 315.5,1196\" stroke=\"#FFFFFF\" stroke-width=\"11\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"426.5,1196 315.5,1196\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"418.5,1204 418.5,1188\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"411.5,1204 411.5,1188\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"315.5,1188 329.5,1196 315.5,1204\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<circle cx=\"336.5\" cy=\"1196\" r=\"5.5\" fill=\"#FFFFFF\" stroke=\"#526B80\" stroke-width=\"2.5\"/>\n</g>\n<g id=\"relation-fk_condition_rule\" data-from=\"rules\" data-to=\"rule_conditions\"><title>fk_condition_rule   rules → rule_conditions</title>\n<polyline points=\"224,1244 224,1394 426.5,1394\" stroke=\"#FFFFFF\" stroke-width=\"11\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"224,1244 224,1394 426.5,1394\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"232,1252 216,1252\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"232,1259 216,1259\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"426.5,1402 412.5,1394 426.5,1386\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<circle cx=\"405.5\" cy=\"1394\" r=\"5.5\" fill=\"#FFFFFF\" stroke=\"#526B80\" stroke-width=\"2.5\"/>\n</g>\n<g id=\"relation-fk_condition_metric\" data-from=\"indicators\" data-to=\"rule_conditions\"><title>fk_condition_metric   indicators → rule_conditions</title>\n<polyline points=\"720.5,1394 609.5,1394\" stroke=\"#FFFFFF\" stroke-width=\"11\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"720.5,1394 609.5,1394\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"712.5,1402 712.5,1386\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"705.5,1402 705.5,1386\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"609.5,1386 623.5,1394 609.5,1402\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<circle cx=\"630.5\" cy=\"1394\" r=\"5.5\" fill=\"#FFFFFF\" stroke=\"#526B80\" stroke-width=\"2.5\"/>\n</g>\n<g id=\"relation-fk_hit_rule\" data-from=\"rules\" data-to=\"alert_matches\"><title>fk_hit_rule   rules → alert_matches</title>\n<polyline points=\"224,1148 224,980\" stroke=\"#FFFFFF\" stroke-width=\"11\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"224,1148 224,980\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"216,1140 232,1140\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"216,1133 232,1133\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"232,980 224,994 216,980\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<circle cx=\"224\" cy=\"1001\" r=\"5.5\" fill=\"#FFFFFF\" stroke=\"#526B80\" stroke-width=\"2.5\"/>\n</g>\n<g id=\"relation-fk_assign_mentor\" data-from=\"mentors\" data-to=\"assignments\"><title>fk_assign_mentor   mentors → assignments</title>\n<polyline points=\"1694,680 1694,884\" stroke=\"#FFFFFF\" stroke-width=\"11\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"1694,680 1694,884\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"1702,688 1686,688\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"1702,695 1686,695\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"1686,884 1694,870 1702,884\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<circle cx=\"1694\" cy=\"863\" r=\"5.5\" fill=\"#FFFFFF\" stroke=\"#526B80\" stroke-width=\"2.5\"/>\n</g>\n<g id=\"relation-fk_eval_assignment\" data-from=\"assignments\" data-to=\"evaluations\"><title>fk_eval_assignment   assignments → evaluations</title>\n<polyline points=\"1785.5,932 1896.5,932\" stroke=\"#FFFFFF\" stroke-width=\"11\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"1785.5,932 1896.5,932\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"1793.5,924 1793.5,940\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"1800.5,924 1800.5,940\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"1896.5,940 1882.5,932 1896.5,924\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<circle cx=\"1875.5\" cy=\"932\" r=\"5.5\" fill=\"#FFFFFF\" stroke=\"#526B80\" stroke-width=\"2.5\"/>\n</g>\n<g id=\"relation-fk_review_eval\" data-from=\"evaluations\" data-to=\"reviews\"><title>fk_review_eval   evaluations → reviews</title>\n<polyline points=\"1988,884 1988,680\" stroke=\"#FFFFFF\" stroke-width=\"11\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"1988,884 1988,680\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"1980,876 1996,876\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"1980,869 1996,869\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"1996,688 1980,688\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<circle cx=\"1988\" cy=\"701\" r=\"5.5\" fill=\"#FFFFFF\" stroke=\"#526B80\" stroke-width=\"2.5\"/>\n</g>\n<g id=\"relation-fk_assign_measure\" data-from=\"measures\" data-to=\"assignments\"><title>fk_assign_measure   measures → assignments</title>\n<polyline points=\"1400,1241 1400,1097 1635.2,1097 1635.2,980\" stroke=\"#FFFFFF\" stroke-width=\"11\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"1400,1241 1400,1097 1635.2,1097 1635.2,980\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"1392,1233 1408,1233\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"1392,1226 1408,1226\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"1643.2,980 1635.2,994 1627.2,980\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<circle cx=\"1635.2\" cy=\"1001\" r=\"5.5\" fill=\"#FFFFFF\" stroke=\"#526B80\" stroke-width=\"2.5\"/>\n</g>\n<g id=\"relation-fk_record_assignment\" data-from=\"assignments\" data-to=\"records\"><title>fk_record_assignment   assignments → records</title>\n<polyline points=\"1694,980 1694,1241\" stroke=\"#FFFFFF\" stroke-width=\"11\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"1694,980 1694,1241\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"1702,988 1686,988\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"1702,995 1686,995\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"1686,1241 1694,1227 1702,1241\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<circle cx=\"1694\" cy=\"1220\" r=\"5.5\" fill=\"#FFFFFF\" stroke=\"#526B80\" stroke-width=\"2.5\"/>\n</g>\n<g id=\"relation-fk_feedback_assignment\" data-from=\"assignments\" data-to=\"feedback\"><title>fk_feedback_assignment   assignments → feedback</title>\n<polyline points=\"1752.8,980 1752.8,1097 1988,1097 1988,1241\" stroke=\"#FFFFFF\" stroke-width=\"11\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"1752.8,980 1752.8,1097 1988,1097 1988,1241\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"1760.8,988 1744.8,988\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"1760.8,995 1744.8,995\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"1980,1241 1988,1227 1996,1241\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<circle cx=\"1988\" cy=\"1220\" r=\"5.5\" fill=\"#FFFFFF\" stroke=\"#526B80\" stroke-width=\"2.5\"/>\n</g>\n<rect x=\"626.77\" y=\"152\" width=\"50\" height=\"30\" rx=\"0\" fill=\"#FFFFFF\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"651.77\" y=\"174\" fill=\"#49647A\" font-size=\"19\" font-weight=\"700\" text-anchor=\"middle\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">发起</text>\n<rect x=\"716.44\" y=\"215\" width=\"50\" height=\"30\" rx=\"0\" fill=\"#FFFFFF\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"741.44\" y=\"237\" fill=\"#49647A\" font-size=\"19\" font-weight=\"700\" text-anchor=\"middle\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">录入</text>\n<rect x=\"879.61\" y=\"464\" width=\"50\" height=\"30\" rx=\"0\" fill=\"#FFFFFF\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"904.61\" y=\"486\" fill=\"#49647A\" font-size=\"19\" font-weight=\"700\" text-anchor=\"middle\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">对应</text>\n<rect x=\"754.66\" y=\"467\" width=\"50\" height=\"30\" rx=\"0\" fill=\"#FFFFFF\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"779.66\" y=\"489\" fill=\"#49647A\" font-size=\"19\" font-weight=\"700\" text-anchor=\"middle\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">包含</text>\n<rect x=\"1228\" y=\"297.5\" width=\"50\" height=\"30\" rx=\"0\" fill=\"#FFFFFF\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"1253\" y=\"319.5\" fill=\"#49647A\" font-size=\"19\" font-weight=\"700\" text-anchor=\"middle\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">记录</text>\n<rect x=\"1413.22\" y=\"215\" width=\"50\" height=\"30\" rx=\"0\" fill=\"#FFFFFF\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"1438.22\" y=\"237\" fill=\"#49647A\" font-size=\"19\" font-weight=\"700\" text-anchor=\"middle\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">建立</text>\n<rect x=\"1535.23\" y=\"152\" width=\"50\" height=\"30\" rx=\"0\" fill=\"#FFFFFF\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"1560.23\" y=\"174\" fill=\"#49647A\" font-size=\"19\" font-weight=\"700\" text-anchor=\"middle\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">审批</text>\n<rect x=\"1449.97\" y=\"413\" width=\"50\" height=\"30\" rx=\"0\" fill=\"#FFFFFF\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"1474.97\" y=\"435\" fill=\"#49647A\" font-size=\"19\" font-weight=\"700\" text-anchor=\"middle\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">对应</text>\n<rect x=\"1330.9\" y=\"458\" width=\"50\" height=\"30\" rx=\"0\" fill=\"#FFFFFF\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"1355.9\" y=\"480\" fill=\"#49647A\" font-size=\"19\" font-weight=\"700\" text-anchor=\"middle\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">派发</text>\n<rect x=\"1228\" y=\"507.5\" width=\"50\" height=\"30\" rx=\"0\" fill=\"#FFFFFF\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"1253\" y=\"529.5\" fill=\"#49647A\" font-size=\"19\" font-weight=\"700\" text-anchor=\"middle\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">接收</text>\n<rect x=\"1022.2\" y=\"467\" width=\"50\" height=\"30\" rx=\"0\" fill=\"#FFFFFF\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"1047.2\" y=\"489\" fill=\"#49647A\" font-size=\"19\" font-weight=\"700\" text-anchor=\"middle\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">操作</text>\n<rect x=\"199\" y=\"467\" width=\"50\" height=\"30\" rx=\"0\" fill=\"#FFFFFF\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"224\" y=\"489\" fill=\"#49647A\" font-size=\"19\" font-weight=\"700\" text-anchor=\"middle\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">包含</text>\n<rect x=\"37.3\" y=\"617\" width=\"50\" height=\"30\" rx=\"0\" fill=\"#FFFFFF\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"62.3\" y=\"639\" fill=\"#49647A\" font-size=\"19\" font-weight=\"700\" text-anchor=\"middle\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">产生</text>\n<rect x=\"346\" y=\"617\" width=\"50\" height=\"30\" rx=\"0\" fill=\"#FFFFFF\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"371\" y=\"639\" fill=\"#49647A\" font-size=\"19\" font-weight=\"700\" text-anchor=\"middle\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">归档</text>\n<rect x=\"329.1\" y=\"809\" width=\"50\" height=\"30\" rx=\"0\" fill=\"#FFFFFF\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"354.1\" y=\"831\" fill=\"#49647A\" font-size=\"19\" font-weight=\"700\" text-anchor=\"middle\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">涵盖</text>\n<rect x=\"648.82\" y=\"746\" width=\"50\" height=\"30\" rx=\"0\" fill=\"#FFFFFF\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"673.82\" y=\"768\" fill=\"#49647A\" font-size=\"19\" font-weight=\"700\" text-anchor=\"middle\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">定级</text>\n<rect x=\"372.64\" y=\"896\" width=\"50\" height=\"30\" rx=\"0\" fill=\"#FFFFFF\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"397.64\" y=\"918\" fill=\"#49647A\" font-size=\"19\" font-weight=\"700\" text-anchor=\"middle\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">取证</text>\n<rect x=\"640\" y=\"617\" width=\"50\" height=\"30\" rx=\"0\" fill=\"#FFFFFF\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"665\" y=\"639\" fill=\"#49647A\" font-size=\"19\" font-weight=\"700\" text-anchor=\"middle\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">具有</text>\n<rect x=\"813.46\" y=\"767\" width=\"50\" height=\"30\" rx=\"0\" fill=\"#FFFFFF\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"838.46\" y=\"789\" fill=\"#49647A\" font-size=\"19\" font-weight=\"700\" text-anchor=\"middle\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">关联</text>\n<rect x=\"941.35\" y=\"746\" width=\"50\" height=\"30\" rx=\"0\" fill=\"#FFFFFF\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"966.35\" y=\"768\" fill=\"#49647A\" font-size=\"19\" font-weight=\"700\" text-anchor=\"middle\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">记载</text>\n<rect x=\"1126.75\" y=\"896\" width=\"50\" height=\"30\" rx=\"0\" fill=\"#FFFFFF\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"1151.75\" y=\"918\" fill=\"#49647A\" font-size=\"19\" font-weight=\"700\" text-anchor=\"middle\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">触发</text>\n<rect x=\"1228\" y=\"938\" width=\"50\" height=\"30\" rx=\"0\" fill=\"#FFFFFF\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"1253\" y=\"960\" fill=\"#49647A\" font-size=\"19\" font-weight=\"700\" text-anchor=\"middle\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">安排</text>\n<rect x=\"493\" y=\"938\" width=\"50\" height=\"30\" rx=\"0\" fill=\"#FFFFFF\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"518\" y=\"960\" fill=\"#49647A\" font-size=\"19\" font-weight=\"700\" text-anchor=\"middle\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">追溯</text>\n<rect x=\"685.75\" y=\"1181\" width=\"50\" height=\"30\" rx=\"0\" fill=\"#FFFFFF\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"710.75\" y=\"1203\" fill=\"#49647A\" font-size=\"19\" font-weight=\"700\" text-anchor=\"middle\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">标识</text>\n<rect x=\"346\" y=\"1181\" width=\"50\" height=\"30\" rx=\"0\" fill=\"#FFFFFF\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"371\" y=\"1203\" fill=\"#49647A\" font-size=\"19\" font-weight=\"700\" text-anchor=\"middle\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">定义</text>\n<rect x=\"300.25\" y=\"1379\" width=\"50\" height=\"30\" rx=\"0\" fill=\"#FFFFFF\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"325.25\" y=\"1401\" fill=\"#49647A\" font-size=\"19\" font-weight=\"700\" text-anchor=\"middle\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">包含</text>\n<rect x=\"640\" y=\"1379\" width=\"50\" height=\"30\" rx=\"0\" fill=\"#FFFFFF\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"665\" y=\"1401\" fill=\"#49647A\" font-size=\"19\" font-weight=\"700\" text-anchor=\"middle\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">限定</text>\n<rect x=\"199\" y=\"1049\" width=\"50\" height=\"30\" rx=\"0\" fill=\"#FFFFFF\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"224\" y=\"1071\" fill=\"#49647A\" font-size=\"19\" font-weight=\"700\" text-anchor=\"middle\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">命中</text>\n<rect x=\"1669\" y=\"767\" width=\"50\" height=\"30\" rx=\"0\" fill=\"#FFFFFF\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"1694\" y=\"789\" fill=\"#49647A\" font-size=\"19\" font-weight=\"700\" text-anchor=\"middle\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">承接</text>\n<rect x=\"1816\" y=\"917\" width=\"50\" height=\"30\" rx=\"0\" fill=\"#FFFFFF\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"1841\" y=\"939\" fill=\"#49647A\" font-size=\"19\" font-weight=\"700\" text-anchor=\"middle\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">评估</text>\n<rect x=\"1963\" y=\"767\" width=\"50\" height=\"30\" rx=\"0\" fill=\"#FFFFFF\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"1988\" y=\"789\" fill=\"#49647A\" font-size=\"19\" font-weight=\"700\" text-anchor=\"middle\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">送审</text>\n<rect x=\"1492.6\" y=\"1082\" width=\"50\" height=\"30\" rx=\"0\" fill=\"#FFFFFF\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"1517.6\" y=\"1104\" fill=\"#49647A\" font-size=\"19\" font-weight=\"700\" text-anchor=\"middle\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">用于</text>\n<rect x=\"1669\" y=\"1095.5\" width=\"50\" height=\"30\" rx=\"0\" fill=\"#FFFFFF\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"1694\" y=\"1117.5\" fill=\"#49647A\" font-size=\"19\" font-weight=\"700\" text-anchor=\"middle\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">跟踪</text>\n<rect x=\"1845.4\" y=\"1082\" width=\"50\" height=\"30\" rx=\"0\" fill=\"#FFFFFF\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"1870.4\" y=\"1104\" fill=\"#49647A\" font-size=\"19\" font-weight=\"700\" text-anchor=\"middle\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">反馈</text>\n<g id=\"entity-scans\" data-key=\"scans\"><title>扫描批次  记录每次批量判定的发起人、学期、扫描人数、新增数和升级数。</title>\n<rect x=\"132.5\" y=\"284\" width=\"183\" height=\"96\" rx=\"11\" fill=\"#FFF2E6\" stroke=\"#D49C65\" stroke-width=\"2.3\"/>\n<text x=\"224\" y=\"328\" fill=\"#A04916\" font-size=\"27\" font-weight=\"700\" text-anchor=\"middle\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">扫描批次</text>\n<text x=\"224\" y=\"359\" fill=\"#49647A\" font-size=\"18\" font-weight=\"400\" text-anchor=\"middle\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">时间、扫描人数</text>\n</g>\n<g id=\"entity-classes\" data-key=\"classes\"><title>行政班  行政班是学生分组和统计的基础。</title>\n<rect x=\"720.5\" y=\"284\" width=\"183\" height=\"96\" rx=\"11\" fill=\"#EAF3FF\" stroke=\"#83ACD9\" stroke-width=\"2.3\"/>\n<text x=\"812\" y=\"328\" fill=\"#22569D\" font-size=\"27\" font-weight=\"700\" text-anchor=\"middle\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">行政班</text>\n<text x=\"812\" y=\"359\" fill=\"#49647A\" font-size=\"18\" font-weight=\"400\" text-anchor=\"middle\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">班名、入学年</text>\n</g>\n<g id=\"entity-users\" data-key=\"users\"><title>用户  管理员、学生和帮扶人共用登录身份。角色与启用标记控制权限。</title>\n<rect x=\"1014.5\" y=\"284\" width=\"183\" height=\"96\" rx=\"11\" fill=\"#EAF3FF\" stroke=\"#83ACD9\" stroke-width=\"2.3\"/>\n<text x=\"1106\" y=\"328\" fill=\"#22569D\" font-size=\"27\" font-weight=\"700\" text-anchor=\"middle\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">用户</text>\n<text x=\"1106\" y=\"359\" fill=\"#49647A\" font-size=\"18\" font-weight=\"400\" text-anchor=\"middle\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">登录名、角色</text>\n</g>\n<g id=\"entity-audit_logs\" data-key=\"audit_logs\"><title>操作审计  保留跨业务操作的执行人、发生时间和变更摘要。</title>\n<rect x=\"1308.5\" y=\"284\" width=\"183\" height=\"96\" rx=\"11\" fill=\"#F0F4F8\" stroke=\"#9AAEBF\" stroke-width=\"2.3\"/>\n<text x=\"1400\" y=\"328\" fill=\"#3F566C\" font-size=\"27\" font-weight=\"700\" text-anchor=\"middle\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">操作审计</text>\n<text x=\"1400\" y=\"359\" fill=\"#49647A\" font-size=\"18\" font-weight=\"400\" text-anchor=\"middle\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">操作、变更摘要</text>\n</g>\n<g id=\"entity-sessions\" data-key=\"sessions\"><title>登录会话  仅保存会话令牌的摘要，过期或失效后拒绝访问。</title>\n<rect x=\"1602.5\" y=\"284\" width=\"183\" height=\"96\" rx=\"11\" fill=\"#F0F4F8\" stroke=\"#9AAEBF\" stroke-width=\"2.3\"/>\n<text x=\"1694\" y=\"328\" fill=\"#3F566C\" font-size=\"27\" font-weight=\"700\" text-anchor=\"middle\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">登录会话</text>\n<text x=\"1694\" y=\"359\" fill=\"#49647A\" font-size=\"18\" font-weight=\"400\" text-anchor=\"middle\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">令牌摘要、到期日</text>\n</g>\n<g id=\"entity-terms\" data-key=\"terms\"><title>学期  当前学期标志为 1，历史学期为 NULL。唯一约束允许至多一个当前学期。</title>\n<rect x=\"132.5\" y=\"584\" width=\"183\" height=\"96\" rx=\"11\" fill=\"#E6F6F1\" stroke=\"#58AB9E\" stroke-width=\"2.3\"/>\n<text x=\"224\" y=\"628\" fill=\"#006C65\" font-size=\"27\" font-weight=\"700\" text-anchor=\"middle\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">学期</text>\n<text x=\"224\" y=\"659\" fill=\"#49647A\" font-size=\"18\" font-weight=\"400\" text-anchor=\"middle\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">起止日期</text>\n</g>\n<g id=\"entity-snapshots\" data-key=\"snapshots\"><title>指标快照  按学生和学期追加版本，记录 GPA、挂科数、学分完成率与出勤率。</title>\n<rect x=\"426.5\" y=\"584\" width=\"183\" height=\"96\" rx=\"11\" fill=\"#E6F6F1\" stroke=\"#58AB9E\" stroke-width=\"2.3\"/>\n<text x=\"518\" y=\"628\" fill=\"#006C65\" font-size=\"27\" font-weight=\"700\" text-anchor=\"middle\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">指标快照</text>\n<text x=\"518\" y=\"659\" fill=\"#49647A\" font-size=\"18\" font-weight=\"400\" text-anchor=\"middle\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">版本、四项指标</text>\n</g>\n<g id=\"entity-students\" data-key=\"students\"><title>学生  复用用户主键，每位学生具有唯一学号，归属一个行政班。</title>\n<rect x=\"720.5\" y=\"584\" width=\"183\" height=\"96\" rx=\"11\" fill=\"#EAF3FF\" stroke=\"#83ACD9\" stroke-width=\"2.3\"/>\n<text x=\"812\" y=\"628\" fill=\"#22569D\" font-size=\"27\" font-weight=\"700\" text-anchor=\"middle\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">学生</text>\n<text x=\"812\" y=\"659\" fill=\"#49647A\" font-size=\"18\" font-weight=\"400\" text-anchor=\"middle\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">学号、班级</text>\n</g>\n<g id=\"entity-alert_events\" data-key=\"alert_events\"><title>预警事件  按发生时间记录单个预警案例的操作与说明。</title>\n<rect x=\"1014.5\" y=\"584\" width=\"183\" height=\"96\" rx=\"11\" fill=\"#FFF2E6\" stroke=\"#D49C65\" stroke-width=\"2.3\"/>\n<text x=\"1106\" y=\"628\" fill=\"#A04916\" font-size=\"27\" font-weight=\"700\" text-anchor=\"middle\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">预警事件</text>\n<text x=\"1106\" y=\"659\" fill=\"#49647A\" font-size=\"18\" font-weight=\"400\" text-anchor=\"middle\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">操作人、详情</text>\n</g>\n<g id=\"entity-notices\" data-key=\"notices\"><title>站内通知  按用户保存预警相关消息，未读时已读时间为空。</title>\n<rect x=\"1308.5\" y=\"584\" width=\"183\" height=\"96\" rx=\"11\" fill=\"#F0F4F8\" stroke=\"#9AAEBF\" stroke-width=\"2.3\"/>\n<text x=\"1400\" y=\"628\" fill=\"#3F566C\" font-size=\"27\" font-weight=\"700\" text-anchor=\"middle\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">站内通知</text>\n<text x=\"1400\" y=\"659\" fill=\"#49647A\" font-size=\"18\" font-weight=\"400\" text-anchor=\"middle\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">收件人、标题</text>\n</g>\n<g id=\"entity-mentors\" data-key=\"mentors\"><title>帮扶人  复用用户主键，记录导师、学长或教师等类型。</title>\n<rect x=\"1602.5\" y=\"584\" width=\"183\" height=\"96\" rx=\"11\" fill=\"#EAF3FF\" stroke=\"#83ACD9\" stroke-width=\"2.3\"/>\n<text x=\"1694\" y=\"628\" fill=\"#22569D\" font-size=\"27\" font-weight=\"700\" text-anchor=\"middle\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">帮扶人</text>\n<text x=\"1694\" y=\"659\" fill=\"#49647A\" font-size=\"18\" font-weight=\"400\" text-anchor=\"middle\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">帮扶人类型</text>\n</g>\n<g id=\"entity-reviews\" data-key=\"reviews\"><title>解除审批  每份评估至多对应一次审批，保留审批人、时间、决定和意见。</title>\n<rect x=\"1896.5\" y=\"584\" width=\"183\" height=\"96\" rx=\"11\" fill=\"#F3EEFF\" stroke=\"#A58ED0\" stroke-width=\"2.3\"/>\n<text x=\"1988\" y=\"628\" fill=\"#6042A2\" font-size=\"27\" font-weight=\"700\" text-anchor=\"middle\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">解除审批</text>\n<text x=\"1988\" y=\"659\" fill=\"#49647A\" font-size=\"18\" font-weight=\"400\" text-anchor=\"middle\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">决定、意见</text>\n</g>\n<g id=\"entity-alert_matches\" data-key=\"alert_matches\"><title>命中依据  关联批次、规则、快照与预警单。证据保留当次规则内容，供事后复核。</title>\n<rect x=\"132.5\" y=\"884\" width=\"183\" height=\"96\" rx=\"11\" fill=\"#FFF2E6\" stroke=\"#D49C65\" stroke-width=\"2.3\"/>\n<text x=\"224\" y=\"928\" fill=\"#A04916\" font-size=\"27\" font-weight=\"700\" text-anchor=\"middle\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">命中依据</text>\n<text x=\"224\" y=\"959\" fill=\"#49647A\" font-size=\"18\" font-weight=\"400\" text-anchor=\"middle\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">规则及实测值</text>\n</g>\n<g id=\"entity-alerts\" data-key=\"alerts\"><title>预警单  每名学生每学期至多一单。复合外键保证定级所用快照与学生、学期一致。</title>\n<rect x=\"720.5\" y=\"884\" width=\"183\" height=\"96\" rx=\"11\" fill=\"#FFF2E6\" stroke=\"#D49C65\" stroke-width=\"2.3\"/>\n<text x=\"812\" y=\"928\" fill=\"#A04916\" font-size=\"27\" font-weight=\"700\" text-anchor=\"middle\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">预警单</text>\n<text x=\"812\" y=\"959\" fill=\"#49647A\" font-size=\"18\" font-weight=\"400\" text-anchor=\"middle\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">等级、处理状态</text>\n</g>\n<g id=\"entity-assignments\" data-key=\"assignments\"><title>派发单  一个预警单至多派发一次。派发单指定帮扶人、措施、计划和截止日期。</title>\n<rect x=\"1602.5\" y=\"884\" width=\"183\" height=\"96\" rx=\"11\" fill=\"#F3EEFF\" stroke=\"#A58ED0\" stroke-width=\"2.3\"/>\n<text x=\"1694\" y=\"928\" fill=\"#6042A2\" font-size=\"27\" font-weight=\"700\" text-anchor=\"middle\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">派发单</text>\n<text x=\"1694\" y=\"959\" fill=\"#49647A\" font-size=\"18\" font-weight=\"400\" text-anchor=\"middle\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">计划、截止日</text>\n</g>\n<g id=\"entity-evaluations\" data-key=\"evaluations\"><title>效果评估  帮扶人申请解除预警时提交，驳回后可再次评估。</title>\n<rect x=\"1896.5\" y=\"884\" width=\"183\" height=\"96\" rx=\"11\" fill=\"#F3EEFF\" stroke=\"#A58ED0\" stroke-width=\"2.3\"/>\n<text x=\"1988\" y=\"928\" fill=\"#6042A2\" font-size=\"27\" font-weight=\"700\" text-anchor=\"middle\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">效果评估</text>\n<text x=\"1988\" y=\"959\" fill=\"#49647A\" font-size=\"18\" font-weight=\"400\" text-anchor=\"middle\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">说明、评分</text>\n</g>\n<g id=\"entity-rules\" data-key=\"rules\"><title>预警规则  一条启用规则按全部满足或任一满足组合条件，命中后给出风险级别。</title>\n<rect x=\"132.5\" y=\"1148\" width=\"183\" height=\"96\" rx=\"11\" fill=\"#E6F6F1\" stroke=\"#58AB9E\" stroke-width=\"2.3\"/>\n<text x=\"224\" y=\"1192\" fill=\"#006C65\" font-size=\"27\" font-weight=\"700\" text-anchor=\"middle\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">预警规则</text>\n<text x=\"224\" y=\"1223\" fill=\"#49647A\" font-size=\"18\" font-weight=\"400\" text-anchor=\"middle\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">组合方式、等级</text>\n</g>\n<g id=\"entity-levels\" data-key=\"levels\"><title>风险等级  以数值 1、2、3 依次表示黄色、橙色、红色风险。</title>\n<rect x=\"426.5\" y=\"1148\" width=\"183\" height=\"96\" rx=\"11\" fill=\"#E6F6F1\" stroke=\"#58AB9E\" stroke-width=\"2.3\"/>\n<text x=\"518\" y=\"1192\" fill=\"#006C65\" font-size=\"27\" font-weight=\"700\" text-anchor=\"middle\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">风险等级</text>\n<text x=\"518\" y=\"1223\" fill=\"#49647A\" font-size=\"18\" font-weight=\"400\" text-anchor=\"middle\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">等级号、名称</text>\n</g>\n<g id=\"entity-rule_conditions\" data-key=\"rule_conditions\"><title>规则条件  将一项指标及其比较条件绑定到规则。同一规则不重复保存相同条件。</title>\n<rect x=\"426.5\" y=\"1346\" width=\"183\" height=\"96\" rx=\"11\" fill=\"#E6F6F1\" stroke=\"#58AB9E\" stroke-width=\"2.3\"/>\n<text x=\"518\" y=\"1390\" fill=\"#006C65\" font-size=\"27\" font-weight=\"700\" text-anchor=\"middle\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">规则条件</text>\n<text x=\"518\" y=\"1421\" fill=\"#49647A\" font-size=\"18\" font-weight=\"400\" text-anchor=\"middle\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">比较符、阈值</text>\n</g>\n<g id=\"entity-indicators\" data-key=\"indicators\"><title>指标字典  记录四种可用于条件比较的指标、单位和上限。</title>\n<rect x=\"720.5\" y=\"1346\" width=\"183\" height=\"96\" rx=\"11\" fill=\"#E6F6F1\" stroke=\"#58AB9E\" stroke-width=\"2.3\"/>\n<text x=\"812\" y=\"1390\" fill=\"#006C65\" font-size=\"27\" font-weight=\"700\" text-anchor=\"middle\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">指标字典</text>\n<text x=\"812\" y=\"1421\" fill=\"#49647A\" font-size=\"18\" font-weight=\"400\" text-anchor=\"middle\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">代码、单位</text>\n</g>\n<g id=\"entity-measures\" data-key=\"measures\"><title>帮扶措施  可在派发时选择的帮扶措施目录。</title>\n<rect x=\"1308.5\" y=\"1241\" width=\"183\" height=\"96\" rx=\"11\" fill=\"#F3EEFF\" stroke=\"#A58ED0\" stroke-width=\"2.3\"/>\n<text x=\"1400\" y=\"1285\" fill=\"#6042A2\" font-size=\"27\" font-weight=\"700\" text-anchor=\"middle\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">帮扶措施</text>\n<text x=\"1400\" y=\"1316\" fill=\"#49647A\" font-size=\"18\" font-weight=\"400\" text-anchor=\"middle\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">措施名称</text>\n</g>\n<g id=\"entity-records\" data-key=\"records\"><title>跟踪记录  帮扶人追加的过程记录，每条记录包含当时的完成进度。</title>\n<rect x=\"1602.5\" y=\"1241\" width=\"183\" height=\"96\" rx=\"11\" fill=\"#F3EEFF\" stroke=\"#A58ED0\" stroke-width=\"2.3\"/>\n<text x=\"1694\" y=\"1285\" fill=\"#6042A2\" font-size=\"27\" font-weight=\"700\" text-anchor=\"middle\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">跟踪记录</text>\n<text x=\"1694\" y=\"1316\" fill=\"#49647A\" font-size=\"18\" font-weight=\"400\" text-anchor=\"middle\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">内容、进度</text>\n</g>\n<g id=\"entity-feedback\" data-key=\"feedback\"><title>学生反馈  由被帮扶学生提交，评分范围为 1 到 5。</title>\n<rect x=\"1896.5\" y=\"1241\" width=\"183\" height=\"96\" rx=\"11\" fill=\"#F3EEFF\" stroke=\"#A58ED0\" stroke-width=\"2.3\"/>\n<text x=\"1988\" y=\"1285\" fill=\"#6042A2\" font-size=\"27\" font-weight=\"700\" text-anchor=\"middle\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">学生反馈</text>\n<text x=\"1988\" y=\"1316\" fill=\"#49647A\" font-size=\"18\" font-weight=\"400\" text-anchor=\"middle\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">内容、满意度</text>\n</g>\n<polyline points=\"54,1486 2076,1486\" stroke=\"#DCE5ED\" stroke-width=\"2\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"57,1524 119,1524\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"65,1516 65,1532\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"72,1516 72,1532\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<text x=\"134\" y=\"1532\" fill=\"#49647A\" font-size=\"22\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">恰好 1</text>\n<polyline points=\"244,1524 306,1524\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"252,1516 252,1532\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<circle cx=\"265\" cy=\"1524\" r=\"5.5\" fill=\"#FFFFFF\" stroke=\"#526B80\" stroke-width=\"2.5\"/>\n<text x=\"321\" y=\"1532\" fill=\"#49647A\" font-size=\"22\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">0 或 1</text>\n<polyline points=\"431,1524 493,1524\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"431,1516 445,1524 431,1532\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<circle cx=\"452\" cy=\"1524\" r=\"5.5\" fill=\"#FFFFFF\" stroke=\"#526B80\" stroke-width=\"2.5\"/>\n<text x=\"508\" y=\"1532\" fill=\"#49647A\" font-size=\"22\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">0 或多条</text>\n<text x=\"784\" y=\"1532\" fill=\"#49647A\" font-size=\"22\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">从双竖线端读向圆圈端。连线交叉处没有连接。</text>\n</svg>\n",
    "LDM": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"4120\" height=\"2868\" viewBox=\"0 0 4120 2868\">\n<rect x=\"0\" y=\"0\" width=\"4120\" height=\"2868\" rx=\"0\" fill=\"#FFFFFF\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"100\" y=\"67\" fill=\"#162F45\" font-size=\"46\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">学业预警与帮扶平台</text>\n<text x=\"100\" y=\"120\" fill=\"#49647A\" font-size=\"30\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">逻辑数据模型   LDM      /      23 张表，122 个属性，34 个外键</text>\n<circle cx=\"2100\" cy=\"60\" r=\"10\" fill=\"#22569D\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"2125\" y=\"70\" fill=\"#22569D\" font-size=\"30\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">用户与组织</text>\n<circle cx=\"2412\" cy=\"60\" r=\"10\" fill=\"#006C65\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"2437\" y=\"70\" fill=\"#006C65\" font-size=\"30\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">指标与规则</text>\n<circle cx=\"2724\" cy=\"60\" r=\"10\" fill=\"#A04916\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"2749\" y=\"70\" fill=\"#A04916\" font-size=\"30\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">学业预警</text>\n<circle cx=\"3036\" cy=\"60\" r=\"10\" fill=\"#6042A2\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"3061\" y=\"70\" fill=\"#6042A2\" font-size=\"30\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">帮扶与审批</text>\n<circle cx=\"3348\" cy=\"60\" r=\"10\" fill=\"#3F566C\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"3373\" y=\"70\" fill=\"#3F566C\" font-size=\"30\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">消息与审计</text>\n<text x=\"2100\" y=\"120\" fill=\"#49647A\" font-size=\"26\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">P 主键　 F 外键　 U 唯一键成员　? 可空</text>\n<polyline points=\"100,147 4020,147\" stroke=\"#DCE5ED\" stroke-width=\"2\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<g id=\"relation-fk_scan_author\" data-from=\"users\" data-to=\"scans\"><title>fk_scan_author   users → scans</title>\n<polyline points=\"2065.34,413.5 2065.34,201 395,201 395,413.5\" stroke=\"#FFFFFF\" stroke-width=\"11\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"2065.34,413.5 2065.34,201 395,201 395,413.5\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"2057.34,405.5 2073.34,405.5\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"2057.34,398.5 2073.34,398.5\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"387,413.5 395,399.5 403,413.5\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<circle cx=\"395\" cy=\"392.5\" r=\"5.5\" fill=\"#FFFFFF\" stroke=\"#526B80\" stroke-width=\"2.5\"/>\n</g>\n<g id=\"relation-fk_snapshot_author\" data-from=\"users\" data-to=\"snapshots\"><title>fk_snapshot_author   users → snapshots</title>\n<polyline points=\"1922,482.3 1841.48,482.3 1841.48,322.8 969,322.8 969,959\" stroke=\"#FFFFFF\" stroke-width=\"11\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"1922,482.3 1841.48,482.3 1841.48,322.8 969,322.8 969,959\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"1914,490.3 1914,474.3\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"1907,490.3 1907,474.3\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"961,959 969,945 977,959\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<circle cx=\"969\" cy=\"938\" r=\"5.5\" fill=\"#FFFFFF\" stroke=\"#526B80\" stroke-width=\"2.5\"/>\n</g>\n<g id=\"relation-fk_student_user\" data-from=\"users\" data-to=\"students\"><title>fk_student_user   users → students</title>\n<polyline points=\"1922,557.7 1841.48,557.7 1841.48,804.2 1606.14,804.2 1606.14,1039.5\" stroke=\"#FFFFFF\" stroke-width=\"11\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"1922,557.7 1841.48,557.7 1841.48,804.2 1606.14,804.2 1606.14,1039.5\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"1914,565.7 1914,549.7\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"1907,565.7 1907,549.7\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"1598.14,1031.5 1614.14,1031.5\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<circle cx=\"1606.14\" cy=\"1018.5\" r=\"5.5\" fill=\"#FFFFFF\" stroke=\"#526B80\" stroke-width=\"2.5\"/>\n</g>\n<g id=\"relation-fk_student_class\" data-from=\"classes\" data-to=\"students\"><title>fk_student_class   classes → students</title>\n<polyline points=\"1479.86,580.5 1479.86,1039.5\" stroke=\"#FFFFFF\" stroke-width=\"11\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"1479.86,580.5 1479.86,1039.5\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"1487.86,588.5 1471.86,588.5\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"1487.86,595.5 1471.86,595.5\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"1471.86,1039.5 1479.86,1025.5 1487.86,1039.5\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<circle cx=\"1479.86\" cy=\"1018.5\" r=\"5.5\" fill=\"#FFFFFF\" stroke=\"#526B80\" stroke-width=\"2.5\"/>\n</g>\n<g id=\"relation-fk_audit_actor\" data-from=\"users\" data-to=\"audit_logs\"><title>fk_audit_actor   users → audit_logs</title>\n<polyline points=\"2312,482.3 2496,482.3\" stroke=\"#FFFFFF\" stroke-width=\"11\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"2312,482.3 2496,482.3\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"2320,474.3 2320,490.3\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"2327,474.3 2327,490.3\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"2496,490.3 2482,482.3 2496,474.3\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<circle cx=\"2475\" cy=\"482.3\" r=\"5.5\" fill=\"#FFFFFF\" stroke=\"#526B80\" stroke-width=\"2.5\"/>\n</g>\n<g id=\"relation-fk_session_user\" data-from=\"users\" data-to=\"sessions\"><title>fk_session_user   users → sessions</title>\n<polyline points=\"2266.24,413.5 2266.24,322.8 3265,322.8 3265,459.5\" stroke=\"#FFFFFF\" stroke-width=\"11\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"2266.24,413.5 2266.24,322.8 3265,322.8 3265,459.5\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"2258.24,405.5 2274.24,405.5\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"2258.24,398.5 2274.24,398.5\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"3257,459.5 3265,445.5 3273,459.5\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<circle cx=\"3265\" cy=\"438.5\" r=\"5.5\" fill=\"#FFFFFF\" stroke=\"#526B80\" stroke-width=\"2.5\"/>\n</g>\n<g id=\"relation-fk_review_admin\" data-from=\"users\" data-to=\"reviews\"><title>fk_review_admin   users → reviews</title>\n<polyline points=\"2168.66,413.5 2168.66,201 3839,201 3839,1005\" stroke=\"#FFFFFF\" stroke-width=\"11\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"2168.66,413.5 2168.66,201 3839,201 3839,1005\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"2160.66,405.5 2176.66,405.5\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"2160.66,398.5 2176.66,398.5\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"3831,1005 3839,991 3847,1005\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<circle cx=\"3839\" cy=\"984\" r=\"5.5\" fill=\"#FFFFFF\" stroke=\"#526B80\" stroke-width=\"2.5\"/>\n</g>\n<g id=\"relation-fk_mentor_user\" data-from=\"users\" data-to=\"mentors\"><title>fk_mentor_user   users → mentors</title>\n<polyline points=\"2312,557.7 2409.74,557.7 2409.74,705.6 3265,705.6 3265,1051\" stroke=\"#FFFFFF\" stroke-width=\"11\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"2312,557.7 2409.74,557.7 2409.74,705.6 3265,705.6 3265,1051\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"2320,549.7 2320,565.7\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"2327,549.7 2327,565.7\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"3257,1043 3273,1043\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<circle cx=\"3265\" cy=\"1030\" r=\"5.5\" fill=\"#FFFFFF\" stroke=\"#526B80\" stroke-width=\"2.5\"/>\n</g>\n<g id=\"relation-fk_assign_admin\" data-from=\"users\" data-to=\"assignments\"><title>fk_assign_admin   users → assignments</title>\n<polyline points=\"2231.8,626.5 2231.8,792.6 2978,792.6 2978,1378.4 3155.94,1378.4 3155.94,1562\" stroke=\"#FFFFFF\" stroke-width=\"11\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"2231.8,626.5 2231.8,792.6 2978,792.6 2978,1378.4 3155.94,1378.4 3155.94,1562\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"2239.8,634.5 2223.8,634.5\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"2239.8,641.5 2223.8,641.5\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"3147.94,1562 3155.94,1548 3163.94,1562\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<circle cx=\"3155.94\" cy=\"1541\" r=\"5.5\" fill=\"#FFFFFF\" stroke=\"#526B80\" stroke-width=\"2.5\"/>\n</g>\n<g id=\"relation-fk_notice_user\" data-from=\"users\" data-to=\"notices\"><title>fk_notice_user   users → notices</title>\n<polyline points=\"2117,626.5 2117,888.3 2691,888.3 2691,993.5\" stroke=\"#FFFFFF\" stroke-width=\"11\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"2117,626.5 2117,888.3 2691,888.3 2691,993.5\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"2125,634.5 2109,634.5\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"2125,641.5 2109,641.5\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"2683,993.5 2691,979.5 2699,993.5\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<circle cx=\"2691\" cy=\"972.5\" r=\"5.5\" fill=\"#FFFFFF\" stroke=\"#526B80\" stroke-width=\"2.5\"/>\n</g>\n<g id=\"relation-fk_event_actor\" data-from=\"users\" data-to=\"alert_events\"><title>fk_event_actor   users → alert_events</title>\n<polyline points=\"2002.2,626.5 2002.2,1005\" stroke=\"#FFFFFF\" stroke-width=\"11\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"2002.2,626.5 2002.2,1005\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"2010.2,634.5 1994.2,634.5\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"2010.2,641.5 1994.2,641.5\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"1994.2,1005 2002.2,991 2010.2,1005\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<circle cx=\"2002.2\" cy=\"984\" r=\"5.5\" fill=\"#FFFFFF\" stroke=\"#526B80\" stroke-width=\"2.5\"/>\n</g>\n<g id=\"relation-fk_scan_term\" data-from=\"terms\" data-to=\"scans\"><title>fk_scan_term   terms → scans</title>\n<polyline points=\"395,1016.5 395,626.5\" stroke=\"#FFFFFF\" stroke-width=\"11\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"395,1016.5 395,626.5\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"387,1008.5 403,1008.5\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"387,1001.5 403,1001.5\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"403,626.5 395,640.5 387,626.5\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<circle cx=\"395\" cy=\"647.5\" r=\"5.5\" fill=\"#FFFFFF\" stroke=\"#526B80\" stroke-width=\"2.5\"/>\n</g>\n<g id=\"relation-fk_hit_scan\" data-from=\"scans\" data-to=\"alert_matches\"><title>fk_hit_scan   scans → alert_matches</title>\n<polyline points=\"200,520 79.3,520 79.3,1680 200,1680\" stroke=\"#FFFFFF\" stroke-width=\"11\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"200,520 79.3,520 79.3,1680 200,1680\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"192,528 192,512\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"185,528 185,512\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"200,1688 186,1680 200,1672\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<circle cx=\"179\" cy=\"1680\" r=\"5.5\" fill=\"#FFFFFF\" stroke=\"#526B80\" stroke-width=\"2.5\"/>\n</g>\n<g id=\"relation-fk_snapshot_term\" data-from=\"terms\" data-to=\"snapshots\"><title>fk_snapshot_term   terms → snapshots</title>\n<polyline points=\"590,1100 774,1100\" stroke=\"#FFFFFF\" stroke-width=\"11\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"590,1100 774,1100\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"598,1092 598,1108\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"605,1092 605,1108\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"774,1108 760,1100 774,1092\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<circle cx=\"753\" cy=\"1100\" r=\"5.5\" fill=\"#FFFFFF\" stroke=\"#526B80\" stroke-width=\"2.5\"/>\n</g>\n<g id=\"relation-fk_alert_term\" data-from=\"terms\" data-to=\"alerts\"><title>fk_alert_term   terms → alerts</title>\n<polyline points=\"395,1183.5 395,1471.2 1410.98,1471.2 1410.98,1539\" stroke=\"#FFFFFF\" stroke-width=\"11\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"395,1183.5 395,1471.2 1410.98,1471.2 1410.98,1539\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"403,1191.5 387,1191.5\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"403,1198.5 387,1198.5\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"1402.98,1539 1410.98,1525 1418.98,1539\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<circle cx=\"1410.98\" cy=\"1518\" r=\"5.5\" fill=\"#FFFFFF\" stroke=\"#526B80\" stroke-width=\"2.5\"/>\n</g>\n<g id=\"relation-fk_alert_snapshot\" data-from=\"snapshots\" data-to=\"alerts\"><title>fk_alert_snapshot   snapshots → alerts</title>\n<polyline points=\"1043.62,1241 1043.62,1349.4 1502.82,1349.4 1502.82,1539\" stroke=\"#FFFFFF\" stroke-width=\"11\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"1043.62,1241 1043.62,1349.4 1502.82,1349.4 1502.82,1539\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"1051.62,1249 1035.62,1249\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"1051.62,1256 1035.62,1256\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"1494.82,1531 1510.82,1531\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<circle cx=\"1502.82\" cy=\"1518\" r=\"5.5\" fill=\"#FFFFFF\" stroke=\"#526B80\" stroke-width=\"2.5\"/>\n</g>\n<g id=\"relation-fk_hit_snapshot\" data-from=\"snapshots\" data-to=\"alert_matches\"><title>fk_hit_snapshot   snapshots → alert_matches</title>\n<polyline points=\"894.38,1241 894.38,1639.4 590,1639.4\" stroke=\"#FFFFFF\" stroke-width=\"11\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"894.38,1241 894.38,1639.4 590,1639.4\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"902.38,1249 886.38,1249\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"902.38,1256 886.38,1256\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"590,1631.4 604,1639.4 590,1647.4\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<circle cx=\"611\" cy=\"1639.4\" r=\"5.5\" fill=\"#FFFFFF\" stroke=\"#526B80\" stroke-width=\"2.5\"/>\n</g>\n<g id=\"relation-fk_snapshot_student\" data-from=\"students\" data-to=\"snapshots\"><title>fk_snapshot_student   students → snapshots</title>\n<polyline points=\"1348,1100 1164,1100\" stroke=\"#FFFFFF\" stroke-width=\"11\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"1348,1100 1164,1100\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"1340,1108 1340,1092\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"1333,1108 1333,1092\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"1164,1092 1178,1100 1164,1108\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<circle cx=\"1185\" cy=\"1100\" r=\"5.5\" fill=\"#FFFFFF\" stroke=\"#526B80\" stroke-width=\"2.5\"/>\n</g>\n<g id=\"relation-fk_alert_student\" data-from=\"students\" data-to=\"alerts\"><title>fk_alert_student   students → alerts</title>\n<polyline points=\"1594.66,1160.5 1594.66,1539\" stroke=\"#FFFFFF\" stroke-width=\"11\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"1594.66,1160.5 1594.66,1539\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"1602.66,1168.5 1586.66,1168.5\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"1602.66,1175.5 1586.66,1175.5\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"1586.66,1539 1594.66,1525 1602.66,1539\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<circle cx=\"1594.66\" cy=\"1518\" r=\"5.5\" fill=\"#FFFFFF\" stroke=\"#526B80\" stroke-width=\"2.5\"/>\n</g>\n<g id=\"relation-fk_event_alert\" data-from=\"alerts\" data-to=\"alert_events\"><title>fk_event_alert   alerts → alert_events</title>\n<polyline points=\"1686.5,1539 1686.5,1349.4 2002.2,1349.4 2002.2,1195\" stroke=\"#FFFFFF\" stroke-width=\"11\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"1686.5,1539 1686.5,1349.4 2002.2,1349.4 2002.2,1195\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"1678.5,1531 1694.5,1531\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"1678.5,1524 1694.5,1524\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"2010.2,1195 2002.2,1209 1994.2,1195\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<circle cx=\"2002.2\" cy=\"1216\" r=\"5.5\" fill=\"#FFFFFF\" stroke=\"#526B80\" stroke-width=\"2.5\"/>\n</g>\n<g id=\"relation-fk_notice_alert\" data-from=\"alerts\" data-to=\"notices\"><title>fk_notice_alert   alerts → notices</title>\n<polyline points=\"1738,1639.4 2691,1639.4 2691,1206.5\" stroke=\"#FFFFFF\" stroke-width=\"11\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"1738,1639.4 2691,1639.4 2691,1206.5\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"1746,1631.4 1746,1647.4\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"1753,1631.4 1753,1647.4\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"2699,1206.5 2691,1220.5 2683,1206.5\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<circle cx=\"2691\" cy=\"1227.5\" r=\"5.5\" fill=\"#FFFFFF\" stroke=\"#526B80\" stroke-width=\"2.5\"/>\n</g>\n<g id=\"relation-fk_assign_alert\" data-from=\"alerts\" data-to=\"assignments\"><title>fk_assign_alert   alerts → assignments</title>\n<polyline points=\"1738,1720.6 3070,1720.6\" stroke=\"#FFFFFF\" stroke-width=\"11\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"1738,1720.6 3070,1720.6\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"1746,1712.6 1746,1728.6\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"1753,1712.6 1753,1728.6\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"3062,1728.6 3062,1712.6\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<circle cx=\"3049\" cy=\"1720.6\" r=\"5.5\" fill=\"#FFFFFF\" stroke=\"#526B80\" stroke-width=\"2.5\"/>\n</g>\n<g id=\"relation-fk_hit_alert\" data-from=\"alerts\" data-to=\"alert_matches\"><title>fk_hit_alert   alerts → alert_matches</title>\n<polyline points=\"1348,1720.6 590,1720.6\" stroke=\"#FFFFFF\" stroke-width=\"11\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"1348,1720.6 590,1720.6\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"1340,1728.6 1340,1712.6\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"1333,1728.6 1333,1712.6\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"590,1712.6 604,1720.6 590,1728.6\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<circle cx=\"611\" cy=\"1720.6\" r=\"5.5\" fill=\"#FFFFFF\" stroke=\"#526B80\" stroke-width=\"2.5\"/>\n</g>\n<g id=\"relation-fk_alert_level\" data-from=\"levels\" data-to=\"alerts\"><title>fk_alert_level   levels → alerts</title>\n<polyline points=\"1164,2190.4 1543,2190.4 1543,1821\" stroke=\"#FFFFFF\" stroke-width=\"11\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"1164,2190.4 1543,2190.4 1543,1821\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"1172,2182.4 1172,2198.4\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"1179,2182.4 1179,2198.4\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"1551,1821 1543,1835 1535,1821\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<circle cx=\"1543\" cy=\"1842\" r=\"5.5\" fill=\"#FFFFFF\" stroke=\"#526B80\" stroke-width=\"2.5\"/>\n</g>\n<g id=\"relation-fk_rule_level\" data-from=\"levels\" data-to=\"rules\"><title>fk_rule_level   levels → rules</title>\n<polyline points=\"774,2190.4 590,2190.4\" stroke=\"#FFFFFF\" stroke-width=\"11\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"774,2190.4 590,2190.4\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"766,2198.4 766,2182.4\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"759,2198.4 759,2182.4\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"590,2182.4 604,2190.4 590,2198.4\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<circle cx=\"611\" cy=\"2190.4\" r=\"5.5\" fill=\"#FFFFFF\" stroke=\"#526B80\" stroke-width=\"2.5\"/>\n</g>\n<g id=\"relation-fk_condition_rule\" data-from=\"rules\" data-to=\"rule_conditions\"><title>fk_condition_rule   rules → rule_conditions</title>\n<polyline points=\"395,2285.4 395,2573.2 774,2573.2\" stroke=\"#FFFFFF\" stroke-width=\"11\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"395,2285.4 395,2573.2 774,2573.2\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"403,2293.4 387,2293.4\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"403,2300.4 387,2300.4\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"774,2581.2 760,2573.2 774,2565.2\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<circle cx=\"753\" cy=\"2573.2\" r=\"5.5\" fill=\"#FFFFFF\" stroke=\"#526B80\" stroke-width=\"2.5\"/>\n</g>\n<g id=\"relation-fk_condition_metric\" data-from=\"indicators\" data-to=\"rule_conditions\"><title>fk_condition_metric   indicators → rule_conditions</title>\n<polyline points=\"1348,2573.2 1164,2573.2\" stroke=\"#FFFFFF\" stroke-width=\"11\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"1348,2573.2 1164,2573.2\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"1340,2581.2 1340,2565.2\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"1333,2581.2 1333,2565.2\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"1164,2565.2 1178,2573.2 1164,2581.2\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<circle cx=\"1185\" cy=\"2573.2\" r=\"5.5\" fill=\"#FFFFFF\" stroke=\"#526B80\" stroke-width=\"2.5\"/>\n</g>\n<g id=\"relation-fk_hit_rule\" data-from=\"rules\" data-to=\"alert_matches\"><title>fk_hit_rule   rules → alert_matches</title>\n<polyline points=\"395,2095.4 395,1775\" stroke=\"#FFFFFF\" stroke-width=\"11\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"395,2095.4 395,1775\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"387,2087.4 403,2087.4\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"387,2080.4 403,2080.4\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"403,1775 395,1789 387,1775\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<circle cx=\"395\" cy=\"1796\" r=\"5.5\" fill=\"#FFFFFF\" stroke=\"#526B80\" stroke-width=\"2.5\"/>\n</g>\n<g id=\"relation-fk_assign_mentor\" data-from=\"mentors\" data-to=\"assignments\"><title>fk_assign_mentor   mentors → assignments</title>\n<polyline points=\"3265,1149 3265,1562\" stroke=\"#FFFFFF\" stroke-width=\"11\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"3265,1149 3265,1562\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"3273,1157 3257,1157\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"3273,1164 3257,1164\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"3257,1562 3265,1548 3273,1562\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<circle cx=\"3265\" cy=\"1541\" r=\"5.5\" fill=\"#FFFFFF\" stroke=\"#526B80\" stroke-width=\"2.5\"/>\n</g>\n<g id=\"relation-fk_eval_assignment\" data-from=\"assignments\" data-to=\"evaluations\"><title>fk_eval_assignment   assignments → evaluations</title>\n<polyline points=\"3460,1680 3644,1680\" stroke=\"#FFFFFF\" stroke-width=\"11\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"3460,1680 3644,1680\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"3468,1672 3468,1688\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"3475,1672 3475,1688\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"3644,1688 3630,1680 3644,1672\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<circle cx=\"3623\" cy=\"1680\" r=\"5.5\" fill=\"#FFFFFF\" stroke=\"#526B80\" stroke-width=\"2.5\"/>\n</g>\n<g id=\"relation-fk_review_eval\" data-from=\"evaluations\" data-to=\"reviews\"><title>fk_review_eval   evaluations → reviews</title>\n<polyline points=\"3839,1596.5 3839,1195\" stroke=\"#FFFFFF\" stroke-width=\"11\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"3839,1596.5 3839,1195\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"3831,1588.5 3847,1588.5\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"3831,1581.5 3847,1581.5\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"3847,1203 3831,1203\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<circle cx=\"3839\" cy=\"1216\" r=\"5.5\" fill=\"#FFFFFF\" stroke=\"#526B80\" stroke-width=\"2.5\"/>\n</g>\n<g id=\"relation-fk_assign_measure\" data-from=\"measures\" data-to=\"assignments\"><title>fk_assign_measure   measures → assignments</title>\n<polyline points=\"2691,2321.2 2691,1999 3150.2,1999 3150.2,1798\" stroke=\"#FFFFFF\" stroke-width=\"11\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"2691,2321.2 2691,1999 3150.2,1999 3150.2,1798\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"2683,2313.2 2699,2313.2\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"2683,2306.2 2699,2306.2\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"3158.2,1798 3150.2,1812 3142.2,1798\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<circle cx=\"3150.2\" cy=\"1819\" r=\"5.5\" fill=\"#FFFFFF\" stroke=\"#526B80\" stroke-width=\"2.5\"/>\n</g>\n<g id=\"relation-fk_record_assignment\" data-from=\"assignments\" data-to=\"records\"><title>fk_record_assignment   assignments → records</title>\n<polyline points=\"3265,1798 3265,2286.7\" stroke=\"#FFFFFF\" stroke-width=\"11\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"3265,1798 3265,2286.7\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"3273,1806 3257,1806\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"3273,1813 3257,1813\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"3257,2286.7 3265,2272.7 3273,2286.7\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<circle cx=\"3265\" cy=\"2265.7\" r=\"5.5\" fill=\"#FFFFFF\" stroke=\"#526B80\" stroke-width=\"2.5\"/>\n</g>\n<g id=\"relation-fk_feedback_assignment\" data-from=\"assignments\" data-to=\"feedback\"><title>fk_feedback_assignment   assignments → feedback</title>\n<polyline points=\"3379.8,1798 3379.8,1999 3839,1999 3839,2286.7\" stroke=\"#FFFFFF\" stroke-width=\"11\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"3379.8,1798 3379.8,1999 3839,1999 3839,2286.7\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"3387.8,1806 3371.8,1806\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"3387.8,1813 3371.8,1813\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"3831,2286.7 3839,2272.7 3847,2286.7\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<circle cx=\"3839\" cy=\"2265.7\" r=\"5.5\" fill=\"#FFFFFF\" stroke=\"#526B80\" stroke-width=\"2.5\"/>\n</g>\n<rect x=\"1205.17\" y=\"186\" width=\"50\" height=\"30\" rx=\"0\" fill=\"#FFFFFF\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"1230.17\" y=\"208\" fill=\"#49647A\" font-size=\"19\" font-weight=\"700\" text-anchor=\"middle\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">发起</text>\n<rect x=\"1380.24\" y=\"307.8\" width=\"50\" height=\"30\" rx=\"0\" fill=\"#FFFFFF\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"1405.24\" y=\"329.8\" fill=\"#49647A\" font-size=\"19\" font-weight=\"700\" text-anchor=\"middle\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">录入</text>\n<rect x=\"1698.81\" y=\"789.2\" width=\"50\" height=\"30\" rx=\"0\" fill=\"#FFFFFF\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"1723.81\" y=\"811.2\" fill=\"#49647A\" font-size=\"19\" font-weight=\"700\" text-anchor=\"middle\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">对应</text>\n<rect x=\"1454.86\" y=\"795\" width=\"50\" height=\"30\" rx=\"0\" fill=\"#FFFFFF\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"1479.86\" y=\"817\" fill=\"#49647A\" font-size=\"19\" font-weight=\"700\" text-anchor=\"middle\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">包含</text>\n<rect x=\"2379\" y=\"467.3\" width=\"50\" height=\"30\" rx=\"0\" fill=\"#FFFFFF\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"2404\" y=\"489.3\" fill=\"#49647A\" font-size=\"19\" font-weight=\"700\" text-anchor=\"middle\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">记录</text>\n<rect x=\"2740.62\" y=\"307.8\" width=\"50\" height=\"30\" rx=\"0\" fill=\"#FFFFFF\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"2765.62\" y=\"329.8\" fill=\"#49647A\" font-size=\"19\" font-weight=\"700\" text-anchor=\"middle\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">建立</text>\n<rect x=\"2978.83\" y=\"186\" width=\"50\" height=\"30\" rx=\"0\" fill=\"#FFFFFF\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"3003.83\" y=\"208\" fill=\"#49647A\" font-size=\"19\" font-weight=\"700\" text-anchor=\"middle\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">审批</text>\n<rect x=\"2812.37\" y=\"690.6\" width=\"50\" height=\"30\" rx=\"0\" fill=\"#FFFFFF\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"2837.37\" y=\"712.6\" fill=\"#49647A\" font-size=\"19\" font-weight=\"700\" text-anchor=\"middle\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">对应</text>\n<rect x=\"2579.9\" y=\"777.6\" width=\"50\" height=\"30\" rx=\"0\" fill=\"#FFFFFF\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"2604.9\" y=\"799.6\" fill=\"#49647A\" font-size=\"19\" font-weight=\"700\" text-anchor=\"middle\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">派发</text>\n<rect x=\"2379\" y=\"873.3\" width=\"50\" height=\"30\" rx=\"0\" fill=\"#FFFFFF\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"2404\" y=\"895.3\" fill=\"#49647A\" font-size=\"19\" font-weight=\"700\" text-anchor=\"middle\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">接收</text>\n<rect x=\"1977.2\" y=\"800.75\" width=\"50\" height=\"30\" rx=\"0\" fill=\"#FFFFFF\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"2002.2\" y=\"822.75\" fill=\"#49647A\" font-size=\"19\" font-weight=\"700\" text-anchor=\"middle\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">操作</text>\n<rect x=\"370\" y=\"806.5\" width=\"50\" height=\"30\" rx=\"0\" fill=\"#FFFFFF\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"395\" y=\"828.5\" fill=\"#49647A\" font-size=\"19\" font-weight=\"700\" text-anchor=\"middle\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">包含</text>\n<rect x=\"54.3\" y=\"1085\" width=\"50\" height=\"30\" rx=\"0\" fill=\"#FFFFFF\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"79.3\" y=\"1107\" fill=\"#49647A\" font-size=\"19\" font-weight=\"700\" text-anchor=\"middle\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">产生</text>\n<rect x=\"657\" y=\"1085\" width=\"50\" height=\"30\" rx=\"0\" fill=\"#FFFFFF\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"682\" y=\"1107\" fill=\"#49647A\" font-size=\"19\" font-weight=\"700\" text-anchor=\"middle\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">归档</text>\n<rect x=\"624\" y=\"1456.2\" width=\"50\" height=\"30\" rx=\"0\" fill=\"#FFFFFF\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"649\" y=\"1478.2\" fill=\"#49647A\" font-size=\"19\" font-weight=\"700\" text-anchor=\"middle\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">涵盖</text>\n<rect x=\"1248.22\" y=\"1334.4\" width=\"50\" height=\"30\" rx=\"0\" fill=\"#FFFFFF\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"1273.22\" y=\"1356.4\" fill=\"#49647A\" font-size=\"19\" font-weight=\"700\" text-anchor=\"middle\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">定级</text>\n<rect x=\"717.19\" y=\"1624.4\" width=\"50\" height=\"30\" rx=\"0\" fill=\"#FFFFFF\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"742.19\" y=\"1646.4\" fill=\"#49647A\" font-size=\"19\" font-weight=\"700\" text-anchor=\"middle\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">取证</text>\n<rect x=\"1231\" y=\"1085\" width=\"50\" height=\"30\" rx=\"0\" fill=\"#FFFFFF\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"1256\" y=\"1107\" fill=\"#49647A\" font-size=\"19\" font-weight=\"700\" text-anchor=\"middle\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">具有</text>\n<rect x=\"1569.66\" y=\"1334.75\" width=\"50\" height=\"30\" rx=\"0\" fill=\"#FFFFFF\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"1594.66\" y=\"1356.75\" fill=\"#49647A\" font-size=\"19\" font-weight=\"700\" text-anchor=\"middle\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">关联</text>\n<rect x=\"1819.35\" y=\"1334.4\" width=\"50\" height=\"30\" rx=\"0\" fill=\"#FFFFFF\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"1844.35\" y=\"1356.4\" fill=\"#49647A\" font-size=\"19\" font-weight=\"700\" text-anchor=\"middle\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">记载</text>\n<rect x=\"2189.5\" y=\"1624.4\" width=\"50\" height=\"30\" rx=\"0\" fill=\"#FFFFFF\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"2214.5\" y=\"1646.4\" fill=\"#49647A\" font-size=\"19\" font-weight=\"700\" text-anchor=\"middle\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">触发</text>\n<rect x=\"2379\" y=\"1705.6\" width=\"50\" height=\"30\" rx=\"0\" fill=\"#FFFFFF\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"2404\" y=\"1727.6\" fill=\"#49647A\" font-size=\"19\" font-weight=\"700\" text-anchor=\"middle\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">安排</text>\n<rect x=\"944\" y=\"1705.6\" width=\"50\" height=\"30\" rx=\"0\" fill=\"#FFFFFF\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"969\" y=\"1727.6\" fill=\"#49647A\" font-size=\"19\" font-weight=\"700\" text-anchor=\"middle\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">追溯</text>\n<rect x=\"1328.5\" y=\"2175.4\" width=\"50\" height=\"30\" rx=\"0\" fill=\"#FFFFFF\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"1353.5\" y=\"2197.4\" fill=\"#49647A\" font-size=\"19\" font-weight=\"700\" text-anchor=\"middle\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">标识</text>\n<rect x=\"657\" y=\"2175.4\" width=\"50\" height=\"30\" rx=\"0\" fill=\"#FFFFFF\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"682\" y=\"2197.4\" fill=\"#49647A\" font-size=\"19\" font-weight=\"700\" text-anchor=\"middle\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">定义</text>\n<rect x=\"559.5\" y=\"2558.2\" width=\"50\" height=\"30\" rx=\"0\" fill=\"#FFFFFF\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"584.5\" y=\"2580.2\" fill=\"#49647A\" font-size=\"19\" font-weight=\"700\" text-anchor=\"middle\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">包含</text>\n<rect x=\"1231\" y=\"2558.2\" width=\"50\" height=\"30\" rx=\"0\" fill=\"#FFFFFF\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"1256\" y=\"2580.2\" fill=\"#49647A\" font-size=\"19\" font-weight=\"700\" text-anchor=\"middle\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">限定</text>\n<rect x=\"370\" y=\"1920.2\" width=\"50\" height=\"30\" rx=\"0\" fill=\"#FFFFFF\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"395\" y=\"1942.2\" fill=\"#49647A\" font-size=\"19\" font-weight=\"700\" text-anchor=\"middle\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">命中</text>\n<rect x=\"3240\" y=\"1340.5\" width=\"50\" height=\"30\" rx=\"0\" fill=\"#FFFFFF\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"3265\" y=\"1362.5\" fill=\"#49647A\" font-size=\"19\" font-weight=\"700\" text-anchor=\"middle\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">承接</text>\n<rect x=\"3527\" y=\"1665\" width=\"50\" height=\"30\" rx=\"0\" fill=\"#FFFFFF\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"3552\" y=\"1687\" fill=\"#49647A\" font-size=\"19\" font-weight=\"700\" text-anchor=\"middle\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">评估</text>\n<rect x=\"3814\" y=\"1380.75\" width=\"50\" height=\"30\" rx=\"0\" fill=\"#FFFFFF\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"3839\" y=\"1402.75\" fill=\"#49647A\" font-size=\"19\" font-weight=\"700\" text-anchor=\"middle\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">送审</text>\n<rect x=\"2895.6\" y=\"1984\" width=\"50\" height=\"30\" rx=\"0\" fill=\"#FFFFFF\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"2920.6\" y=\"2006\" fill=\"#49647A\" font-size=\"19\" font-weight=\"700\" text-anchor=\"middle\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">用于</text>\n<rect x=\"3240\" y=\"2027.35\" width=\"50\" height=\"30\" rx=\"0\" fill=\"#FFFFFF\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"3265\" y=\"2049.35\" fill=\"#49647A\" font-size=\"19\" font-weight=\"700\" text-anchor=\"middle\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">跟踪</text>\n<rect x=\"3584.4\" y=\"1984\" width=\"50\" height=\"30\" rx=\"0\" fill=\"#FFFFFF\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"3609.4\" y=\"2006\" fill=\"#49647A\" font-size=\"19\" font-weight=\"700\" text-anchor=\"middle\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">反馈</text>\n<g id=\"entity-scans\" data-key=\"scans\"><title>扫描批次  记录每次批量判定的发起人、学期、扫描人数、新增数和升级数。</title>\n<rect x=\"200\" y=\"413.5\" width=\"390\" height=\"213\" rx=\"8\" fill=\"#FFFFFF\" stroke=\"#D49C65\" stroke-width=\"2\"/>\n<rect x=\"200\" y=\"413.5\" width=\"390\" height=\"42\" rx=\"8\" fill=\"#A04916\" stroke=\"none\" stroke-width=\"1\"/>\n<rect x=\"200\" y=\"433.5\" width=\"390\" height=\"22\" rx=\"0\" fill=\"#A04916\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"213\" y=\"441.5\" fill=\"#FFFFFF\" font-size=\"20\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">扫描批次</text>\n<text x=\"577\" y=\"441.5\" fill=\"#FFFFFF\" font-size=\"19\" font-weight=\"700\" text-anchor=\"end\" font-family=\"Consolas,monospace\">scans</text>\n<g data-field=\"id\"><title>批次号　INT AUTO_INCREMENT PRIMARY KEY</title>\n<text x=\"213\" y=\"476.5\" fill=\"#A04916\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">P</text>\n<text x=\"256\" y=\"476.5\" fill=\"#223A50\" font-size=\"16\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">批次号</text>\n<text x=\"578\" y=\"476.5\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">id</text>\n</g>\n<rect x=\"202\" y=\"482.5\" width=\"386\" height=\"23\" rx=\"0\" fill=\"#F4F7FA\" stroke=\"none\" stroke-width=\"1\"/>\n<g data-field=\"term_id\"><title>学期号　INT NOT NULL</title>\n<text x=\"213\" y=\"499.5\" fill=\"#A04916\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">F</text>\n<text x=\"256\" y=\"499.5\" fill=\"#223A50\" font-size=\"16\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">学期号</text>\n<text x=\"578\" y=\"499.5\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">term_id</text>\n</g>\n<g data-field=\"created_by\"><title>发起人　INT NOT NULL</title>\n<text x=\"213\" y=\"522.5\" fill=\"#A04916\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">F</text>\n<text x=\"256\" y=\"522.5\" fill=\"#223A50\" font-size=\"16\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">发起人</text>\n<text x=\"578\" y=\"522.5\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">created_by</text>\n</g>\n<rect x=\"202\" y=\"528.5\" width=\"386\" height=\"23\" rx=\"0\" fill=\"#F4F7FA\" stroke=\"none\" stroke-width=\"1\"/>\n<g data-field=\"total\"><title>扫描人数　INT NOT NULL DEFAULT 0</title>\n<text x=\"256\" y=\"545.5\" fill=\"#223A50\" font-size=\"16\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">扫描人数</text>\n<text x=\"578\" y=\"545.5\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">total</text>\n</g>\n<g data-field=\"created\"><title>新增数　INT NOT NULL DEFAULT 0</title>\n<text x=\"256\" y=\"568.5\" fill=\"#223A50\" font-size=\"16\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">新增数</text>\n<text x=\"578\" y=\"568.5\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">created</text>\n</g>\n<rect x=\"202\" y=\"574.5\" width=\"386\" height=\"23\" rx=\"0\" fill=\"#F4F7FA\" stroke=\"none\" stroke-width=\"1\"/>\n<g data-field=\"upgraded\"><title>升级数　INT NOT NULL DEFAULT 0</title>\n<text x=\"256\" y=\"591.5\" fill=\"#223A50\" font-size=\"16\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">升级数</text>\n<text x=\"578\" y=\"591.5\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">upgraded</text>\n</g>\n<g data-field=\"created_at\"><title>执行时间　DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP</title>\n<text x=\"256\" y=\"614.5\" fill=\"#223A50\" font-size=\"16\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">执行时间</text>\n<text x=\"578\" y=\"614.5\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">created_at</text>\n</g>\n</g>\n<g id=\"entity-classes\" data-key=\"classes\"><title>行政班  行政班是学生分组和统计的基础。</title>\n<rect x=\"1348\" y=\"459.5\" width=\"390\" height=\"121\" rx=\"8\" fill=\"#FFFFFF\" stroke=\"#83ACD9\" stroke-width=\"2\"/>\n<rect x=\"1348\" y=\"459.5\" width=\"390\" height=\"42\" rx=\"8\" fill=\"#22569D\" stroke=\"none\" stroke-width=\"1\"/>\n<rect x=\"1348\" y=\"479.5\" width=\"390\" height=\"22\" rx=\"0\" fill=\"#22569D\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"1361\" y=\"487.5\" fill=\"#FFFFFF\" font-size=\"20\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">行政班</text>\n<text x=\"1725\" y=\"487.5\" fill=\"#FFFFFF\" font-size=\"19\" font-weight=\"700\" text-anchor=\"end\" font-family=\"Consolas,monospace\">classes</text>\n<g data-field=\"id\"><title>班级号　INT AUTO_INCREMENT PRIMARY KEY</title>\n<text x=\"1361\" y=\"522.5\" fill=\"#22569D\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">P</text>\n<text x=\"1404\" y=\"522.5\" fill=\"#223A50\" font-size=\"16\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">班级号</text>\n<text x=\"1726\" y=\"522.5\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">id</text>\n</g>\n<rect x=\"1350\" y=\"528.5\" width=\"386\" height=\"23\" rx=\"0\" fill=\"#F4F7FA\" stroke=\"none\" stroke-width=\"1\"/>\n<g data-field=\"name\"><title>班级名称　VARCHAR(60) NOT NULL UNIQUE</title>\n<text x=\"1361\" y=\"545.5\" fill=\"#22569D\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">U</text>\n<text x=\"1404\" y=\"545.5\" fill=\"#223A50\" font-size=\"16\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">班级名称</text>\n<text x=\"1726\" y=\"545.5\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">name</text>\n</g>\n<g data-field=\"entry_year\"><title>入学年　SMALLINT NOT NULL</title>\n<text x=\"1404\" y=\"568.5\" fill=\"#223A50\" font-size=\"16\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">入学年</text>\n<text x=\"1726\" y=\"568.5\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">entry_year</text>\n</g>\n</g>\n<g id=\"entity-users\" data-key=\"users\"><title>用户  管理员、学生和帮扶人共用登录身份。角色与启用标记控制权限。</title>\n<rect x=\"1922\" y=\"413.5\" width=\"390\" height=\"213\" rx=\"8\" fill=\"#FFFFFF\" stroke=\"#83ACD9\" stroke-width=\"2\"/>\n<rect x=\"1922\" y=\"413.5\" width=\"390\" height=\"42\" rx=\"8\" fill=\"#22569D\" stroke=\"none\" stroke-width=\"1\"/>\n<rect x=\"1922\" y=\"433.5\" width=\"390\" height=\"22\" rx=\"0\" fill=\"#22569D\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"1935\" y=\"441.5\" fill=\"#FFFFFF\" font-size=\"20\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">用户</text>\n<text x=\"2299\" y=\"441.5\" fill=\"#FFFFFF\" font-size=\"19\" font-weight=\"700\" text-anchor=\"end\" font-family=\"Consolas,monospace\">users</text>\n<g data-field=\"id\"><title>用户号　INT AUTO_INCREMENT PRIMARY KEY</title>\n<text x=\"1935\" y=\"476.5\" fill=\"#22569D\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">P</text>\n<text x=\"1978\" y=\"476.5\" fill=\"#223A50\" font-size=\"16\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">用户号</text>\n<text x=\"2300\" y=\"476.5\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">id</text>\n</g>\n<rect x=\"1924\" y=\"482.5\" width=\"386\" height=\"23\" rx=\"0\" fill=\"#F4F7FA\" stroke=\"none\" stroke-width=\"1\"/>\n<g data-field=\"username\"><title>登录名　VARCHAR(40) NOT NULL UNIQUE</title>\n<text x=\"1935\" y=\"499.5\" fill=\"#22569D\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">U</text>\n<text x=\"1978\" y=\"499.5\" fill=\"#223A50\" font-size=\"16\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">登录名</text>\n<text x=\"2300\" y=\"499.5\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">username</text>\n</g>\n<g data-field=\"password_hash\"><title>加盐密码哈希　VARCHAR(180) NOT NULL</title>\n<text x=\"1978\" y=\"522.5\" fill=\"#223A50\" font-size=\"16\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">加盐密码哈希</text>\n<text x=\"2300\" y=\"522.5\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">password_hash</text>\n</g>\n<rect x=\"1924\" y=\"528.5\" width=\"386\" height=\"23\" rx=\"0\" fill=\"#F4F7FA\" stroke=\"none\" stroke-width=\"1\"/>\n<g data-field=\"name\"><title>姓名　VARCHAR(40) NOT NULL</title>\n<text x=\"1978\" y=\"545.5\" fill=\"#223A50\" font-size=\"16\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">姓名</text>\n<text x=\"2300\" y=\"545.5\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">name</text>\n</g>\n<g data-field=\"role\"><title>角色　ENUM(&#x27;admin&#x27;,&#x27;mentor&#x27;,&#x27;student&#x27;) NOT NULL</title>\n<text x=\"1978\" y=\"568.5\" fill=\"#223A50\" font-size=\"16\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">角色</text>\n<text x=\"2300\" y=\"568.5\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">role</text>\n</g>\n<rect x=\"1924\" y=\"574.5\" width=\"386\" height=\"23\" rx=\"0\" fill=\"#F4F7FA\" stroke=\"none\" stroke-width=\"1\"/>\n<g data-field=\"enabled\"><title>是否启用　BOOLEAN NOT NULL DEFAULT TRUE</title>\n<text x=\"1978\" y=\"591.5\" fill=\"#223A50\" font-size=\"16\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">是否启用</text>\n<text x=\"2300\" y=\"591.5\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">enabled</text>\n</g>\n<g data-field=\"created_at\"><title>创建时间　DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP</title>\n<text x=\"1978\" y=\"614.5\" fill=\"#223A50\" font-size=\"16\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">创建时间</text>\n<text x=\"2300\" y=\"614.5\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">created_at</text>\n</g>\n</g>\n<g id=\"entity-audit_logs\" data-key=\"audit_logs\"><title>操作审计  保留跨业务操作的执行人、发生时间和变更摘要。</title>\n<rect x=\"2496\" y=\"436.5\" width=\"390\" height=\"167\" rx=\"8\" fill=\"#FFFFFF\" stroke=\"#9AAEBF\" stroke-width=\"2\"/>\n<rect x=\"2496\" y=\"436.5\" width=\"390\" height=\"42\" rx=\"8\" fill=\"#3F566C\" stroke=\"none\" stroke-width=\"1\"/>\n<rect x=\"2496\" y=\"456.5\" width=\"390\" height=\"22\" rx=\"0\" fill=\"#3F566C\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"2509\" y=\"464.5\" fill=\"#FFFFFF\" font-size=\"20\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">操作审计</text>\n<text x=\"2873\" y=\"464.5\" fill=\"#FFFFFF\" font-size=\"19\" font-weight=\"700\" text-anchor=\"end\" font-family=\"Consolas,monospace\">audit_logs</text>\n<g data-field=\"id\"><title>日志号　INT AUTO_INCREMENT PRIMARY KEY</title>\n<text x=\"2509\" y=\"499.5\" fill=\"#3F566C\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">P</text>\n<text x=\"2552\" y=\"499.5\" fill=\"#223A50\" font-size=\"16\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">日志号</text>\n<text x=\"2874\" y=\"499.5\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">id</text>\n</g>\n<rect x=\"2498\" y=\"505.5\" width=\"386\" height=\"23\" rx=\"0\" fill=\"#F4F7FA\" stroke=\"none\" stroke-width=\"1\"/>\n<g data-field=\"actor_id\"><title>操作人　INT NOT NULL</title>\n<text x=\"2509\" y=\"522.5\" fill=\"#3F566C\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">F</text>\n<text x=\"2552\" y=\"522.5\" fill=\"#223A50\" font-size=\"16\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">操作人</text>\n<text x=\"2874\" y=\"522.5\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">actor_id</text>\n</g>\n<g data-field=\"action\"><title>操作名称　VARCHAR(60) NOT NULL</title>\n<text x=\"2552\" y=\"545.5\" fill=\"#223A50\" font-size=\"16\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">操作名称</text>\n<text x=\"2874\" y=\"545.5\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">action</text>\n</g>\n<rect x=\"2498\" y=\"551.5\" width=\"386\" height=\"23\" rx=\"0\" fill=\"#F4F7FA\" stroke=\"none\" stroke-width=\"1\"/>\n<g data-field=\"detail\"><title>变更摘要　VARCHAR(800) NOT NULL</title>\n<text x=\"2552\" y=\"568.5\" fill=\"#223A50\" font-size=\"16\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">变更摘要</text>\n<text x=\"2874\" y=\"568.5\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">detail</text>\n</g>\n<g data-field=\"created_at\"><title>写入时间　DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP</title>\n<text x=\"2552\" y=\"591.5\" fill=\"#223A50\" font-size=\"16\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">写入时间</text>\n<text x=\"2874\" y=\"591.5\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">created_at</text>\n</g>\n</g>\n<g id=\"entity-sessions\" data-key=\"sessions\"><title>登录会话  仅保存会话令牌的摘要，过期或失效后拒绝访问。</title>\n<rect x=\"3070\" y=\"459.5\" width=\"390\" height=\"121\" rx=\"8\" fill=\"#FFFFFF\" stroke=\"#9AAEBF\" stroke-width=\"2\"/>\n<rect x=\"3070\" y=\"459.5\" width=\"390\" height=\"42\" rx=\"8\" fill=\"#3F566C\" stroke=\"none\" stroke-width=\"1\"/>\n<rect x=\"3070\" y=\"479.5\" width=\"390\" height=\"22\" rx=\"0\" fill=\"#3F566C\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"3083\" y=\"487.5\" fill=\"#FFFFFF\" font-size=\"20\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">登录会话</text>\n<text x=\"3447\" y=\"487.5\" fill=\"#FFFFFF\" font-size=\"19\" font-weight=\"700\" text-anchor=\"end\" font-family=\"Consolas,monospace\">sessions</text>\n<g data-field=\"token_hash\"><title>会话令牌摘要　CHAR(64) PRIMARY KEY</title>\n<text x=\"3083\" y=\"522.5\" fill=\"#3F566C\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">P</text>\n<text x=\"3126\" y=\"522.5\" fill=\"#223A50\" font-size=\"16\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">会话令牌摘要</text>\n<text x=\"3448\" y=\"522.5\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">token_hash</text>\n</g>\n<rect x=\"3072\" y=\"528.5\" width=\"386\" height=\"23\" rx=\"0\" fill=\"#F4F7FA\" stroke=\"none\" stroke-width=\"1\"/>\n<g data-field=\"user_id\"><title>用户号　INT NOT NULL</title>\n<text x=\"3083\" y=\"545.5\" fill=\"#3F566C\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">F</text>\n<text x=\"3126\" y=\"545.5\" fill=\"#223A50\" font-size=\"16\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">用户号</text>\n<text x=\"3448\" y=\"545.5\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">user_id</text>\n</g>\n<g data-field=\"expires_at\"><title>过期时间　DATETIME NOT NULL</title>\n<text x=\"3126\" y=\"568.5\" fill=\"#223A50\" font-size=\"16\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">过期时间</text>\n<text x=\"3448\" y=\"568.5\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">expires_at</text>\n</g>\n</g>\n<g id=\"entity-terms\" data-key=\"terms\"><title>学期  当前学期标志为 1，历史学期为 NULL。唯一约束允许至多一个当前学期。</title>\n<rect x=\"200\" y=\"1016.5\" width=\"390\" height=\"167\" rx=\"8\" fill=\"#FFFFFF\" stroke=\"#58AB9E\" stroke-width=\"2\"/>\n<rect x=\"200\" y=\"1016.5\" width=\"390\" height=\"42\" rx=\"8\" fill=\"#006C65\" stroke=\"none\" stroke-width=\"1\"/>\n<rect x=\"200\" y=\"1036.5\" width=\"390\" height=\"22\" rx=\"0\" fill=\"#006C65\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"213\" y=\"1044.5\" fill=\"#FFFFFF\" font-size=\"20\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">学期</text>\n<text x=\"577\" y=\"1044.5\" fill=\"#FFFFFF\" font-size=\"19\" font-weight=\"700\" text-anchor=\"end\" font-family=\"Consolas,monospace\">terms</text>\n<g data-field=\"id\"><title>学期号　INT AUTO_INCREMENT PRIMARY KEY</title>\n<text x=\"213\" y=\"1079.5\" fill=\"#006C65\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">P</text>\n<text x=\"256\" y=\"1079.5\" fill=\"#223A50\" font-size=\"16\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">学期号</text>\n<text x=\"578\" y=\"1079.5\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">id</text>\n</g>\n<rect x=\"202\" y=\"1085.5\" width=\"386\" height=\"23\" rx=\"0\" fill=\"#F4F7FA\" stroke=\"none\" stroke-width=\"1\"/>\n<g data-field=\"name\"><title>学期名称　VARCHAR(40) NOT NULL UNIQUE</title>\n<text x=\"213\" y=\"1102.5\" fill=\"#006C65\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">U</text>\n<text x=\"256\" y=\"1102.5\" fill=\"#223A50\" font-size=\"16\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">学期名称</text>\n<text x=\"578\" y=\"1102.5\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">name</text>\n</g>\n<g data-field=\"start_date\"><title>起始日期　DATE NOT NULL</title>\n<text x=\"256\" y=\"1125.5\" fill=\"#223A50\" font-size=\"16\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">起始日期</text>\n<text x=\"578\" y=\"1125.5\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">start_date</text>\n</g>\n<rect x=\"202\" y=\"1131.5\" width=\"386\" height=\"23\" rx=\"0\" fill=\"#F4F7FA\" stroke=\"none\" stroke-width=\"1\"/>\n<g data-field=\"end_date\"><title>截止日期　DATE NOT NULL</title>\n<text x=\"256\" y=\"1148.5\" fill=\"#223A50\" font-size=\"16\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">截止日期</text>\n<text x=\"578\" y=\"1148.5\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">end_date</text>\n</g>\n<g data-field=\"is_current\"><title>当前为1，归档为空　BOOLEAN NULL UNIQUE</title>\n<text x=\"213\" y=\"1171.5\" fill=\"#006C65\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">U?</text>\n<text x=\"256\" y=\"1171.5\" fill=\"#223A50\" font-size=\"16\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">是否当前学期</text>\n<text x=\"578\" y=\"1171.5\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">is_current</text>\n</g>\n</g>\n<g id=\"entity-snapshots\" data-key=\"snapshots\"><title>指标快照  按学生和学期追加版本，记录 GPA、挂科数、学分完成率与出勤率。</title>\n<rect x=\"774\" y=\"959\" width=\"390\" height=\"282\" rx=\"8\" fill=\"#FFFFFF\" stroke=\"#58AB9E\" stroke-width=\"2\"/>\n<rect x=\"774\" y=\"959\" width=\"390\" height=\"42\" rx=\"8\" fill=\"#006C65\" stroke=\"none\" stroke-width=\"1\"/>\n<rect x=\"774\" y=\"979\" width=\"390\" height=\"22\" rx=\"0\" fill=\"#006C65\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"787\" y=\"987\" fill=\"#FFFFFF\" font-size=\"20\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">指标快照</text>\n<text x=\"1151\" y=\"987\" fill=\"#FFFFFF\" font-size=\"19\" font-weight=\"700\" text-anchor=\"end\" font-family=\"Consolas,monospace\">snapshots</text>\n<g data-field=\"id\"><title>快照号　INT AUTO_INCREMENT PRIMARY KEY</title>\n<text x=\"787\" y=\"1022\" fill=\"#006C65\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">PU</text>\n<text x=\"830\" y=\"1022\" fill=\"#223A50\" font-size=\"16\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">快照号</text>\n<text x=\"1152\" y=\"1022\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">id</text>\n</g>\n<rect x=\"776\" y=\"1028\" width=\"386\" height=\"23\" rx=\"0\" fill=\"#F4F7FA\" stroke=\"none\" stroke-width=\"1\"/>\n<g data-field=\"term_id\"><title>学期号　INT NOT NULL</title>\n<text x=\"787\" y=\"1045\" fill=\"#006C65\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">FU</text>\n<text x=\"830\" y=\"1045\" fill=\"#223A50\" font-size=\"16\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">学期号</text>\n<text x=\"1152\" y=\"1045\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">term_id</text>\n</g>\n<g data-field=\"student_id\"><title>学生号　INT NOT NULL</title>\n<text x=\"787\" y=\"1068\" fill=\"#006C65\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">FU</text>\n<text x=\"830\" y=\"1068\" fill=\"#223A50\" font-size=\"16\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">学生号</text>\n<text x=\"1152\" y=\"1068\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">student_id</text>\n</g>\n<rect x=\"776\" y=\"1074\" width=\"386\" height=\"23\" rx=\"0\" fill=\"#F4F7FA\" stroke=\"none\" stroke-width=\"1\"/>\n<g data-field=\"version\"><title>学期内版本号　INT NOT NULL</title>\n<text x=\"787\" y=\"1091\" fill=\"#006C65\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">U</text>\n<text x=\"830\" y=\"1091\" fill=\"#223A50\" font-size=\"16\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">学期内版本号</text>\n<text x=\"1152\" y=\"1091\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">version</text>\n</g>\n<g data-field=\"gpa\"><title>平均绩点　DECIMAL(3,2) NOT NULL</title>\n<text x=\"830\" y=\"1114\" fill=\"#223A50\" font-size=\"16\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">平均绩点</text>\n<text x=\"1152\" y=\"1114\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">gpa</text>\n</g>\n<rect x=\"776\" y=\"1120\" width=\"386\" height=\"23\" rx=\"0\" fill=\"#F4F7FA\" stroke=\"none\" stroke-width=\"1\"/>\n<g data-field=\"failed\"><title>挂科数　SMALLINT NOT NULL</title>\n<text x=\"830\" y=\"1137\" fill=\"#223A50\" font-size=\"16\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">挂科数</text>\n<text x=\"1152\" y=\"1137\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">failed</text>\n</g>\n<g data-field=\"credits\"><title>学分完成率百分数　DECIMAL(5,2) NOT NULL</title>\n<text x=\"830\" y=\"1160\" fill=\"#223A50\" font-size=\"16\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">学分完成率百分数</text>\n<text x=\"1152\" y=\"1160\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">credits</text>\n</g>\n<rect x=\"776\" y=\"1166\" width=\"386\" height=\"23\" rx=\"0\" fill=\"#F4F7FA\" stroke=\"none\" stroke-width=\"1\"/>\n<g data-field=\"attendance\"><title>出勤率百分数　DECIMAL(5,2) NOT NULL</title>\n<text x=\"830\" y=\"1183\" fill=\"#223A50\" font-size=\"16\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">出勤率百分数</text>\n<text x=\"1152\" y=\"1183\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">attendance</text>\n</g>\n<g data-field=\"created_by\"><title>录入人　INT NOT NULL</title>\n<text x=\"787\" y=\"1206\" fill=\"#006C65\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">F</text>\n<text x=\"830\" y=\"1206\" fill=\"#223A50\" font-size=\"16\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">录入人</text>\n<text x=\"1152\" y=\"1206\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">created_by</text>\n</g>\n<rect x=\"776\" y=\"1212\" width=\"386\" height=\"23\" rx=\"0\" fill=\"#F4F7FA\" stroke=\"none\" stroke-width=\"1\"/>\n<g data-field=\"created_at\"><title>采集时间　DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP</title>\n<text x=\"830\" y=\"1229\" fill=\"#223A50\" font-size=\"16\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">采集时间</text>\n<text x=\"1152\" y=\"1229\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">created_at</text>\n</g>\n</g>\n<g id=\"entity-students\" data-key=\"students\"><title>学生  复用用户主键，每位学生具有唯一学号，归属一个行政班。</title>\n<rect x=\"1348\" y=\"1039.5\" width=\"390\" height=\"121\" rx=\"8\" fill=\"#FFFFFF\" stroke=\"#83ACD9\" stroke-width=\"2\"/>\n<rect x=\"1348\" y=\"1039.5\" width=\"390\" height=\"42\" rx=\"8\" fill=\"#22569D\" stroke=\"none\" stroke-width=\"1\"/>\n<rect x=\"1348\" y=\"1059.5\" width=\"390\" height=\"22\" rx=\"0\" fill=\"#22569D\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"1361\" y=\"1067.5\" fill=\"#FFFFFF\" font-size=\"20\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">学生</text>\n<text x=\"1725\" y=\"1067.5\" fill=\"#FFFFFF\" font-size=\"19\" font-weight=\"700\" text-anchor=\"end\" font-family=\"Consolas,monospace\">students</text>\n<g data-field=\"id\"><title>学生用户号　INT PRIMARY KEY</title>\n<text x=\"1361\" y=\"1102.5\" fill=\"#22569D\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">PF</text>\n<text x=\"1404\" y=\"1102.5\" fill=\"#223A50\" font-size=\"16\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">学生用户号</text>\n<text x=\"1726\" y=\"1102.5\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">id</text>\n</g>\n<rect x=\"1350\" y=\"1108.5\" width=\"386\" height=\"23\" rx=\"0\" fill=\"#F4F7FA\" stroke=\"none\" stroke-width=\"1\"/>\n<g data-field=\"student_no\"><title>学号　VARCHAR(20) NOT NULL UNIQUE</title>\n<text x=\"1361\" y=\"1125.5\" fill=\"#22569D\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">U</text>\n<text x=\"1404\" y=\"1125.5\" fill=\"#223A50\" font-size=\"16\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">学号</text>\n<text x=\"1726\" y=\"1125.5\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">student_no</text>\n</g>\n<g data-field=\"class_id\"><title>班级号　INT NOT NULL</title>\n<text x=\"1361\" y=\"1148.5\" fill=\"#22569D\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">F</text>\n<text x=\"1404\" y=\"1148.5\" fill=\"#223A50\" font-size=\"16\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">班级号</text>\n<text x=\"1726\" y=\"1148.5\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">class_id</text>\n</g>\n</g>\n<g id=\"entity-alert_events\" data-key=\"alert_events\"><title>预警事件  按发生时间记录单个预警案例的操作与说明。</title>\n<rect x=\"1922\" y=\"1005\" width=\"390\" height=\"190\" rx=\"8\" fill=\"#FFFFFF\" stroke=\"#D49C65\" stroke-width=\"2\"/>\n<rect x=\"1922\" y=\"1005\" width=\"390\" height=\"42\" rx=\"8\" fill=\"#A04916\" stroke=\"none\" stroke-width=\"1\"/>\n<rect x=\"1922\" y=\"1025\" width=\"390\" height=\"22\" rx=\"0\" fill=\"#A04916\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"1935\" y=\"1033\" fill=\"#FFFFFF\" font-size=\"20\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">预警事件</text>\n<text x=\"2299\" y=\"1033\" fill=\"#FFFFFF\" font-size=\"19\" font-weight=\"700\" text-anchor=\"end\" font-family=\"Consolas,monospace\">alert_events</text>\n<g data-field=\"id\"><title>事件号　INT AUTO_INCREMENT PRIMARY KEY</title>\n<text x=\"1935\" y=\"1068\" fill=\"#A04916\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">P</text>\n<text x=\"1978\" y=\"1068\" fill=\"#223A50\" font-size=\"16\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">事件号</text>\n<text x=\"2300\" y=\"1068\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">id</text>\n</g>\n<rect x=\"1924\" y=\"1074\" width=\"386\" height=\"23\" rx=\"0\" fill=\"#F4F7FA\" stroke=\"none\" stroke-width=\"1\"/>\n<g data-field=\"alert_id\"><title>预警号　INT NOT NULL</title>\n<text x=\"1935\" y=\"1091\" fill=\"#A04916\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">F</text>\n<text x=\"1978\" y=\"1091\" fill=\"#223A50\" font-size=\"16\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">预警号</text>\n<text x=\"2300\" y=\"1091\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">alert_id</text>\n</g>\n<g data-field=\"actor_id\"><title>操作人　INT NOT NULL</title>\n<text x=\"1935\" y=\"1114\" fill=\"#A04916\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">F</text>\n<text x=\"1978\" y=\"1114\" fill=\"#223A50\" font-size=\"16\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">操作人</text>\n<text x=\"2300\" y=\"1114\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">actor_id</text>\n</g>\n<rect x=\"1924\" y=\"1120\" width=\"386\" height=\"23\" rx=\"0\" fill=\"#F4F7FA\" stroke=\"none\" stroke-width=\"1\"/>\n<g data-field=\"action\"><title>操作类型　VARCHAR(32) NOT NULL</title>\n<text x=\"1978\" y=\"1137\" fill=\"#223A50\" font-size=\"16\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">操作类型</text>\n<text x=\"2300\" y=\"1137\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">action</text>\n</g>\n<g data-field=\"detail\"><title>事件详情　VARCHAR(800) NOT NULL</title>\n<text x=\"1978\" y=\"1160\" fill=\"#223A50\" font-size=\"16\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">事件详情</text>\n<text x=\"2300\" y=\"1160\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">detail</text>\n</g>\n<rect x=\"1924\" y=\"1166\" width=\"386\" height=\"23\" rx=\"0\" fill=\"#F4F7FA\" stroke=\"none\" stroke-width=\"1\"/>\n<g data-field=\"created_at\"><title>发生时间　DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP</title>\n<text x=\"1978\" y=\"1183\" fill=\"#223A50\" font-size=\"16\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">发生时间</text>\n<text x=\"2300\" y=\"1183\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">created_at</text>\n</g>\n</g>\n<g id=\"entity-notices\" data-key=\"notices\"><title>站内通知  按用户保存预警相关消息，未读时已读时间为空。</title>\n<rect x=\"2496\" y=\"993.5\" width=\"390\" height=\"213\" rx=\"8\" fill=\"#FFFFFF\" stroke=\"#9AAEBF\" stroke-width=\"2\"/>\n<rect x=\"2496\" y=\"993.5\" width=\"390\" height=\"42\" rx=\"8\" fill=\"#3F566C\" stroke=\"none\" stroke-width=\"1\"/>\n<rect x=\"2496\" y=\"1013.5\" width=\"390\" height=\"22\" rx=\"0\" fill=\"#3F566C\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"2509\" y=\"1021.5\" fill=\"#FFFFFF\" font-size=\"20\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">站内通知</text>\n<text x=\"2873\" y=\"1021.5\" fill=\"#FFFFFF\" font-size=\"19\" font-weight=\"700\" text-anchor=\"end\" font-family=\"Consolas,monospace\">notices</text>\n<g data-field=\"id\"><title>通知号　INT AUTO_INCREMENT PRIMARY KEY</title>\n<text x=\"2509\" y=\"1056.5\" fill=\"#3F566C\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">P</text>\n<text x=\"2552\" y=\"1056.5\" fill=\"#223A50\" font-size=\"16\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">通知号</text>\n<text x=\"2874\" y=\"1056.5\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">id</text>\n</g>\n<rect x=\"2498\" y=\"1062.5\" width=\"386\" height=\"23\" rx=\"0\" fill=\"#F4F7FA\" stroke=\"none\" stroke-width=\"1\"/>\n<g data-field=\"user_id\"><title>收件人　INT NOT NULL</title>\n<text x=\"2509\" y=\"1079.5\" fill=\"#3F566C\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">F</text>\n<text x=\"2552\" y=\"1079.5\" fill=\"#223A50\" font-size=\"16\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">收件人</text>\n<text x=\"2874\" y=\"1079.5\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">user_id</text>\n</g>\n<g data-field=\"alert_id\"><title>关联预警号　INT NOT NULL</title>\n<text x=\"2509\" y=\"1102.5\" fill=\"#3F566C\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">F</text>\n<text x=\"2552\" y=\"1102.5\" fill=\"#223A50\" font-size=\"16\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">关联预警号</text>\n<text x=\"2874\" y=\"1102.5\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">alert_id</text>\n</g>\n<rect x=\"2498\" y=\"1108.5\" width=\"386\" height=\"23\" rx=\"0\" fill=\"#F4F7FA\" stroke=\"none\" stroke-width=\"1\"/>\n<g data-field=\"title\"><title>通知标题　VARCHAR(80) NOT NULL</title>\n<text x=\"2552\" y=\"1125.5\" fill=\"#223A50\" font-size=\"16\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">通知标题</text>\n<text x=\"2874\" y=\"1125.5\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">title</text>\n</g>\n<g data-field=\"content\"><title>通知正文　VARCHAR(800) NOT NULL</title>\n<text x=\"2552\" y=\"1148.5\" fill=\"#223A50\" font-size=\"16\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">通知正文</text>\n<text x=\"2874\" y=\"1148.5\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">content</text>\n</g>\n<rect x=\"2498\" y=\"1154.5\" width=\"386\" height=\"23\" rx=\"0\" fill=\"#F4F7FA\" stroke=\"none\" stroke-width=\"1\"/>\n<g data-field=\"read_at\"><title>已读时间　DATETIME NULL</title>\n<text x=\"2509\" y=\"1171.5\" fill=\"#3F566C\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">?</text>\n<text x=\"2552\" y=\"1171.5\" fill=\"#223A50\" font-size=\"16\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">已读时间</text>\n<text x=\"2874\" y=\"1171.5\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">read_at</text>\n</g>\n<g data-field=\"created_at\"><title>发送时间　DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP</title>\n<text x=\"2552\" y=\"1194.5\" fill=\"#223A50\" font-size=\"16\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">发送时间</text>\n<text x=\"2874\" y=\"1194.5\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">created_at</text>\n</g>\n</g>\n<g id=\"entity-mentors\" data-key=\"mentors\"><title>帮扶人  复用用户主键，记录导师、学长或教师等类型。</title>\n<rect x=\"3070\" y=\"1051\" width=\"390\" height=\"98\" rx=\"8\" fill=\"#FFFFFF\" stroke=\"#83ACD9\" stroke-width=\"2\"/>\n<rect x=\"3070\" y=\"1051\" width=\"390\" height=\"42\" rx=\"8\" fill=\"#22569D\" stroke=\"none\" stroke-width=\"1\"/>\n<rect x=\"3070\" y=\"1071\" width=\"390\" height=\"22\" rx=\"0\" fill=\"#22569D\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"3083\" y=\"1079\" fill=\"#FFFFFF\" font-size=\"20\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">帮扶人</text>\n<text x=\"3447\" y=\"1079\" fill=\"#FFFFFF\" font-size=\"19\" font-weight=\"700\" text-anchor=\"end\" font-family=\"Consolas,monospace\">mentors</text>\n<g data-field=\"id\"><title>帮扶人用户号　INT PRIMARY KEY</title>\n<text x=\"3083\" y=\"1114\" fill=\"#22569D\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">PF</text>\n<text x=\"3126\" y=\"1114\" fill=\"#223A50\" font-size=\"16\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">帮扶人用户号</text>\n<text x=\"3448\" y=\"1114\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">id</text>\n</g>\n<rect x=\"3072\" y=\"1120\" width=\"386\" height=\"23\" rx=\"0\" fill=\"#F4F7FA\" stroke=\"none\" stroke-width=\"1\"/>\n<g data-field=\"title\"><title>帮扶人类型　VARCHAR(30) NOT NULL</title>\n<text x=\"3126\" y=\"1137\" fill=\"#223A50\" font-size=\"16\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">帮扶人类型</text>\n<text x=\"3448\" y=\"1137\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">title</text>\n</g>\n</g>\n<g id=\"entity-reviews\" data-key=\"reviews\"><title>解除审批  每份评估至多对应一次审批，保留审批人、时间、决定和意见。</title>\n<rect x=\"3644\" y=\"1005\" width=\"390\" height=\"190\" rx=\"8\" fill=\"#FFFFFF\" stroke=\"#A58ED0\" stroke-width=\"2\"/>\n<rect x=\"3644\" y=\"1005\" width=\"390\" height=\"42\" rx=\"8\" fill=\"#6042A2\" stroke=\"none\" stroke-width=\"1\"/>\n<rect x=\"3644\" y=\"1025\" width=\"390\" height=\"22\" rx=\"0\" fill=\"#6042A2\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"3657\" y=\"1033\" fill=\"#FFFFFF\" font-size=\"20\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">解除审批</text>\n<text x=\"4021\" y=\"1033\" fill=\"#FFFFFF\" font-size=\"19\" font-weight=\"700\" text-anchor=\"end\" font-family=\"Consolas,monospace\">reviews</text>\n<g data-field=\"id\"><title>审批号　INT AUTO_INCREMENT PRIMARY KEY</title>\n<text x=\"3657\" y=\"1068\" fill=\"#6042A2\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">P</text>\n<text x=\"3700\" y=\"1068\" fill=\"#223A50\" font-size=\"16\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">审批号</text>\n<text x=\"4022\" y=\"1068\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">id</text>\n</g>\n<rect x=\"3646\" y=\"1074\" width=\"386\" height=\"23\" rx=\"0\" fill=\"#F4F7FA\" stroke=\"none\" stroke-width=\"1\"/>\n<g data-field=\"evaluation_id\"><title>评估号　INT NOT NULL UNIQUE</title>\n<text x=\"3657\" y=\"1091\" fill=\"#6042A2\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">FU</text>\n<text x=\"3700\" y=\"1091\" fill=\"#223A50\" font-size=\"16\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">评估号</text>\n<text x=\"4022\" y=\"1091\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">evaluation_id</text>\n</g>\n<g data-field=\"reviewer_id\"><title>审批人　INT NOT NULL</title>\n<text x=\"3657\" y=\"1114\" fill=\"#6042A2\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">F</text>\n<text x=\"3700\" y=\"1114\" fill=\"#223A50\" font-size=\"16\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">审批人</text>\n<text x=\"4022\" y=\"1114\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">reviewer_id</text>\n</g>\n<rect x=\"3646\" y=\"1120\" width=\"386\" height=\"23\" rx=\"0\" fill=\"#F4F7FA\" stroke=\"none\" stroke-width=\"1\"/>\n<g data-field=\"decision\"><title>审批决定　ENUM(&#x27;approve&#x27;,&#x27;reject&#x27;) NOT NULL</title>\n<text x=\"3700\" y=\"1137\" fill=\"#223A50\" font-size=\"16\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">审批决定</text>\n<text x=\"4022\" y=\"1137\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">decision</text>\n</g>\n<g data-field=\"comment\"><title>审批意见　VARCHAR(500) NOT NULL</title>\n<text x=\"3700\" y=\"1160\" fill=\"#223A50\" font-size=\"16\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">审批意见</text>\n<text x=\"4022\" y=\"1160\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">comment</text>\n</g>\n<rect x=\"3646\" y=\"1166\" width=\"386\" height=\"23\" rx=\"0\" fill=\"#F4F7FA\" stroke=\"none\" stroke-width=\"1\"/>\n<g data-field=\"created_at\"><title>审批时间　DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP</title>\n<text x=\"3700\" y=\"1183\" fill=\"#223A50\" font-size=\"16\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">审批时间</text>\n<text x=\"4022\" y=\"1183\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">created_at</text>\n</g>\n</g>\n<g id=\"entity-alert_matches\" data-key=\"alert_matches\"><title>命中依据  关联批次、规则、快照与预警单。证据保留当次规则内容，供事后复核。</title>\n<rect x=\"200\" y=\"1585\" width=\"390\" height=\"190\" rx=\"8\" fill=\"#FFFFFF\" stroke=\"#D49C65\" stroke-width=\"2\"/>\n<rect x=\"200\" y=\"1585\" width=\"390\" height=\"42\" rx=\"8\" fill=\"#A04916\" stroke=\"none\" stroke-width=\"1\"/>\n<rect x=\"200\" y=\"1605\" width=\"390\" height=\"22\" rx=\"0\" fill=\"#A04916\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"213\" y=\"1613\" fill=\"#FFFFFF\" font-size=\"20\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">命中依据</text>\n<text x=\"577\" y=\"1613\" fill=\"#FFFFFF\" font-size=\"19\" font-weight=\"700\" text-anchor=\"end\" font-family=\"Consolas,monospace\">alert_matches</text>\n<g data-field=\"id\"><title>命中号　INT AUTO_INCREMENT PRIMARY KEY</title>\n<text x=\"213\" y=\"1648\" fill=\"#A04916\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">P</text>\n<text x=\"256\" y=\"1648\" fill=\"#223A50\" font-size=\"16\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">命中号</text>\n<text x=\"578\" y=\"1648\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">id</text>\n</g>\n<rect x=\"202\" y=\"1654\" width=\"386\" height=\"23\" rx=\"0\" fill=\"#F4F7FA\" stroke=\"none\" stroke-width=\"1\"/>\n<g data-field=\"alert_id\"><title>预警号　INT NOT NULL</title>\n<text x=\"213\" y=\"1671\" fill=\"#A04916\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">FU</text>\n<text x=\"256\" y=\"1671\" fill=\"#223A50\" font-size=\"16\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">预警号</text>\n<text x=\"578\" y=\"1671\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">alert_id</text>\n</g>\n<g data-field=\"scan_id\"><title>批次号　INT NOT NULL</title>\n<text x=\"213\" y=\"1694\" fill=\"#A04916\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">FU</text>\n<text x=\"256\" y=\"1694\" fill=\"#223A50\" font-size=\"16\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">批次号</text>\n<text x=\"578\" y=\"1694\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">scan_id</text>\n</g>\n<rect x=\"202\" y=\"1700\" width=\"386\" height=\"23\" rx=\"0\" fill=\"#F4F7FA\" stroke=\"none\" stroke-width=\"1\"/>\n<g data-field=\"snapshot_id\"><title>依据快照号　INT NOT NULL</title>\n<text x=\"213\" y=\"1717\" fill=\"#A04916\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">F</text>\n<text x=\"256\" y=\"1717\" fill=\"#223A50\" font-size=\"16\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">依据快照号</text>\n<text x=\"578\" y=\"1717\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">snapshot_id</text>\n</g>\n<g data-field=\"rule_id\"><title>规则号　INT NOT NULL</title>\n<text x=\"213\" y=\"1740\" fill=\"#A04916\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">FU</text>\n<text x=\"256\" y=\"1740\" fill=\"#223A50\" font-size=\"16\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">规则号</text>\n<text x=\"578\" y=\"1740\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">rule_id</text>\n</g>\n<rect x=\"202\" y=\"1746\" width=\"386\" height=\"23\" rx=\"0\" fill=\"#F4F7FA\" stroke=\"none\" stroke-width=\"1\"/>\n<g data-field=\"evidence\"><title>当次规则与实测值　JSON NOT NULL</title>\n<text x=\"256\" y=\"1763\" fill=\"#223A50\" font-size=\"16\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">当次规则与实测值</text>\n<text x=\"578\" y=\"1763\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">evidence</text>\n</g>\n</g>\n<g id=\"entity-alerts\" data-key=\"alerts\"><title>预警单  每名学生每学期至多一单。复合外键保证定级所用快照与学生、学期一致。</title>\n<rect x=\"1348\" y=\"1539\" width=\"390\" height=\"282\" rx=\"8\" fill=\"#FFFFFF\" stroke=\"#D49C65\" stroke-width=\"2\"/>\n<rect x=\"1348\" y=\"1539\" width=\"390\" height=\"42\" rx=\"8\" fill=\"#A04916\" stroke=\"none\" stroke-width=\"1\"/>\n<rect x=\"1348\" y=\"1559\" width=\"390\" height=\"22\" rx=\"0\" fill=\"#A04916\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"1361\" y=\"1567\" fill=\"#FFFFFF\" font-size=\"20\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">预警单</text>\n<text x=\"1725\" y=\"1567\" fill=\"#FFFFFF\" font-size=\"19\" font-weight=\"700\" text-anchor=\"end\" font-family=\"Consolas,monospace\">alerts</text>\n<g data-field=\"id\"><title>预警号　INT AUTO_INCREMENT PRIMARY KEY</title>\n<text x=\"1361\" y=\"1602\" fill=\"#A04916\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">P</text>\n<text x=\"1404\" y=\"1602\" fill=\"#223A50\" font-size=\"16\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">预警号</text>\n<text x=\"1726\" y=\"1602\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">id</text>\n</g>\n<rect x=\"1350\" y=\"1608\" width=\"386\" height=\"23\" rx=\"0\" fill=\"#F4F7FA\" stroke=\"none\" stroke-width=\"1\"/>\n<g data-field=\"student_id\"><title>学生号　INT NOT NULL</title>\n<text x=\"1361\" y=\"1625\" fill=\"#A04916\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">FU</text>\n<text x=\"1404\" y=\"1625\" fill=\"#223A50\" font-size=\"16\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">学生号</text>\n<text x=\"1726\" y=\"1625\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">student_id</text>\n</g>\n<g data-field=\"term_id\"><title>学期号　INT NOT NULL</title>\n<text x=\"1361\" y=\"1648\" fill=\"#A04916\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">FU</text>\n<text x=\"1404\" y=\"1648\" fill=\"#223A50\" font-size=\"16\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">学期号</text>\n<text x=\"1726\" y=\"1648\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">term_id</text>\n</g>\n<rect x=\"1350\" y=\"1654\" width=\"386\" height=\"23\" rx=\"0\" fill=\"#F4F7FA\" stroke=\"none\" stroke-width=\"1\"/>\n<g data-field=\"level_id\"><title>当前等级　TINYINT NOT NULL</title>\n<text x=\"1361\" y=\"1671\" fill=\"#A04916\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">F</text>\n<text x=\"1404\" y=\"1671\" fill=\"#223A50\" font-size=\"16\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">当前等级</text>\n<text x=\"1726\" y=\"1671\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">level_id</text>\n</g>\n<g data-field=\"snapshot_id\"><title>定级快照号　INT NOT NULL</title>\n<text x=\"1361\" y=\"1694\" fill=\"#A04916\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">F</text>\n<text x=\"1404\" y=\"1694\" fill=\"#223A50\" font-size=\"16\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">定级快照号</text>\n<text x=\"1726\" y=\"1694\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">snapshot_id</text>\n</g>\n<rect x=\"1350\" y=\"1700\" width=\"386\" height=\"23\" rx=\"0\" fill=\"#F4F7FA\" stroke=\"none\" stroke-width=\"1\"/>\n<g data-field=\"status\"><title>处理状态　ENUM(&#x27;pending&#x27;,&#x27;active&#x27;,&#x27;review&#x27;,&#x27;closed&#x27;) NOT NULL DEFAULT &#x27;pending&#x27;</title>\n<text x=\"1404\" y=\"1717\" fill=\"#223A50\" font-size=\"16\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">处理状态</text>\n<text x=\"1726\" y=\"1717\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">status</text>\n</g>\n<g data-field=\"reason\"><title>预警原因　VARCHAR(500) NOT NULL</title>\n<text x=\"1404\" y=\"1740\" fill=\"#223A50\" font-size=\"16\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">预警原因</text>\n<text x=\"1726\" y=\"1740\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">reason</text>\n</g>\n<rect x=\"1350\" y=\"1746\" width=\"386\" height=\"23\" rx=\"0\" fill=\"#F4F7FA\" stroke=\"none\" stroke-width=\"1\"/>\n<g data-field=\"created_at\"><title>预警时间　DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP</title>\n<text x=\"1404\" y=\"1763\" fill=\"#223A50\" font-size=\"16\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">预警时间</text>\n<text x=\"1726\" y=\"1763\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">created_at</text>\n</g>\n<g data-field=\"updated_at\"><title>更新时间　DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP</title>\n<text x=\"1404\" y=\"1786\" fill=\"#223A50\" font-size=\"16\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">更新时间</text>\n<text x=\"1726\" y=\"1786\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">updated_at</text>\n</g>\n<rect x=\"1350\" y=\"1792\" width=\"386\" height=\"23\" rx=\"0\" fill=\"#F4F7FA\" stroke=\"none\" stroke-width=\"1\"/>\n<g data-field=\"closed_at\"><title>解除时间　DATETIME NULL</title>\n<text x=\"1361\" y=\"1809\" fill=\"#A04916\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">?</text>\n<text x=\"1404\" y=\"1809\" fill=\"#223A50\" font-size=\"16\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">解除时间</text>\n<text x=\"1726\" y=\"1809\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">closed_at</text>\n</g>\n</g>\n<g id=\"entity-assignments\" data-key=\"assignments\"><title>派发单  一个预警单至多派发一次。派发单指定帮扶人、措施、计划和截止日期。</title>\n<rect x=\"3070\" y=\"1562\" width=\"390\" height=\"236\" rx=\"8\" fill=\"#FFFFFF\" stroke=\"#A58ED0\" stroke-width=\"2\"/>\n<rect x=\"3070\" y=\"1562\" width=\"390\" height=\"42\" rx=\"8\" fill=\"#6042A2\" stroke=\"none\" stroke-width=\"1\"/>\n<rect x=\"3070\" y=\"1582\" width=\"390\" height=\"22\" rx=\"0\" fill=\"#6042A2\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"3083\" y=\"1590\" fill=\"#FFFFFF\" font-size=\"20\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">派发单</text>\n<text x=\"3447\" y=\"1590\" fill=\"#FFFFFF\" font-size=\"19\" font-weight=\"700\" text-anchor=\"end\" font-family=\"Consolas,monospace\">assignments</text>\n<g data-field=\"id\"><title>派发号　INT AUTO_INCREMENT PRIMARY KEY</title>\n<text x=\"3083\" y=\"1625\" fill=\"#6042A2\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">P</text>\n<text x=\"3126\" y=\"1625\" fill=\"#223A50\" font-size=\"16\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">派发号</text>\n<text x=\"3448\" y=\"1625\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">id</text>\n</g>\n<rect x=\"3072\" y=\"1631\" width=\"386\" height=\"23\" rx=\"0\" fill=\"#F4F7FA\" stroke=\"none\" stroke-width=\"1\"/>\n<g data-field=\"alert_id\"><title>预警号　INT NOT NULL UNIQUE</title>\n<text x=\"3083\" y=\"1648\" fill=\"#6042A2\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">FU</text>\n<text x=\"3126\" y=\"1648\" fill=\"#223A50\" font-size=\"16\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">预警号</text>\n<text x=\"3448\" y=\"1648\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">alert_id</text>\n</g>\n<g data-field=\"mentor_id\"><title>帮扶人　INT NOT NULL</title>\n<text x=\"3083\" y=\"1671\" fill=\"#6042A2\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">F</text>\n<text x=\"3126\" y=\"1671\" fill=\"#223A50\" font-size=\"16\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">帮扶人</text>\n<text x=\"3448\" y=\"1671\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">mentor_id</text>\n</g>\n<rect x=\"3072\" y=\"1677\" width=\"386\" height=\"23\" rx=\"0\" fill=\"#F4F7FA\" stroke=\"none\" stroke-width=\"1\"/>\n<g data-field=\"measure_id\"><title>措施号　INT NOT NULL</title>\n<text x=\"3083\" y=\"1694\" fill=\"#6042A2\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">F</text>\n<text x=\"3126\" y=\"1694\" fill=\"#223A50\" font-size=\"16\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">措施号</text>\n<text x=\"3448\" y=\"1694\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">measure_id</text>\n</g>\n<g data-field=\"assigned_by\"><title>派发人　INT NOT NULL</title>\n<text x=\"3083\" y=\"1717\" fill=\"#6042A2\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">F</text>\n<text x=\"3126\" y=\"1717\" fill=\"#223A50\" font-size=\"16\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">派发人</text>\n<text x=\"3448\" y=\"1717\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">assigned_by</text>\n</g>\n<rect x=\"3072\" y=\"1723\" width=\"386\" height=\"23\" rx=\"0\" fill=\"#F4F7FA\" stroke=\"none\" stroke-width=\"1\"/>\n<g data-field=\"plan\"><title>帮扶计划　VARCHAR(500) NOT NULL</title>\n<text x=\"3126\" y=\"1740\" fill=\"#223A50\" font-size=\"16\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">帮扶计划</text>\n<text x=\"3448\" y=\"1740\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">plan</text>\n</g>\n<g data-field=\"due_date\"><title>计划截止日　DATE NOT NULL</title>\n<text x=\"3126\" y=\"1763\" fill=\"#223A50\" font-size=\"16\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">计划截止日</text>\n<text x=\"3448\" y=\"1763\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">due_date</text>\n</g>\n<rect x=\"3072\" y=\"1769\" width=\"386\" height=\"23\" rx=\"0\" fill=\"#F4F7FA\" stroke=\"none\" stroke-width=\"1\"/>\n<g data-field=\"created_at\"><title>派发时间　DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP</title>\n<text x=\"3126\" y=\"1786\" fill=\"#223A50\" font-size=\"16\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">派发时间</text>\n<text x=\"3448\" y=\"1786\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">created_at</text>\n</g>\n</g>\n<g id=\"entity-evaluations\" data-key=\"evaluations\"><title>效果评估  帮扶人申请解除预警时提交，驳回后可再次评估。</title>\n<rect x=\"3644\" y=\"1596.5\" width=\"390\" height=\"167\" rx=\"8\" fill=\"#FFFFFF\" stroke=\"#A58ED0\" stroke-width=\"2\"/>\n<rect x=\"3644\" y=\"1596.5\" width=\"390\" height=\"42\" rx=\"8\" fill=\"#6042A2\" stroke=\"none\" stroke-width=\"1\"/>\n<rect x=\"3644\" y=\"1616.5\" width=\"390\" height=\"22\" rx=\"0\" fill=\"#6042A2\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"3657\" y=\"1624.5\" fill=\"#FFFFFF\" font-size=\"20\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">效果评估</text>\n<text x=\"4021\" y=\"1624.5\" fill=\"#FFFFFF\" font-size=\"19\" font-weight=\"700\" text-anchor=\"end\" font-family=\"Consolas,monospace\">evaluations</text>\n<g data-field=\"id\"><title>评估号　INT AUTO_INCREMENT PRIMARY KEY</title>\n<text x=\"3657\" y=\"1659.5\" fill=\"#6042A2\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">P</text>\n<text x=\"3700\" y=\"1659.5\" fill=\"#223A50\" font-size=\"16\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">评估号</text>\n<text x=\"4022\" y=\"1659.5\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">id</text>\n</g>\n<rect x=\"3646\" y=\"1665.5\" width=\"386\" height=\"23\" rx=\"0\" fill=\"#F4F7FA\" stroke=\"none\" stroke-width=\"1\"/>\n<g data-field=\"assignment_id\"><title>派发号　INT NOT NULL</title>\n<text x=\"3657\" y=\"1682.5\" fill=\"#6042A2\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">F</text>\n<text x=\"3700\" y=\"1682.5\" fill=\"#223A50\" font-size=\"16\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">派发号</text>\n<text x=\"4022\" y=\"1682.5\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">assignment_id</text>\n</g>\n<g data-field=\"summary\"><title>评估说明　VARCHAR(500) NOT NULL</title>\n<text x=\"3700\" y=\"1705.5\" fill=\"#223A50\" font-size=\"16\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">评估说明</text>\n<text x=\"4022\" y=\"1705.5\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">summary</text>\n</g>\n<rect x=\"3646\" y=\"1711.5\" width=\"386\" height=\"23\" rx=\"0\" fill=\"#F4F7FA\" stroke=\"none\" stroke-width=\"1\"/>\n<g data-field=\"score\"><title>效果评分　TINYINT NOT NULL</title>\n<text x=\"3700\" y=\"1728.5\" fill=\"#223A50\" font-size=\"16\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">效果评分</text>\n<text x=\"4022\" y=\"1728.5\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">score</text>\n</g>\n<g data-field=\"created_at\"><title>申请时间　DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP</title>\n<text x=\"3700\" y=\"1751.5\" fill=\"#223A50\" font-size=\"16\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">申请时间</text>\n<text x=\"4022\" y=\"1751.5\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">created_at</text>\n</g>\n</g>\n<g id=\"entity-rules\" data-key=\"rules\"><title>预警规则  一条启用规则按全部满足或任一满足组合条件，命中后给出风险级别。</title>\n<rect x=\"200\" y=\"2095.4\" width=\"390\" height=\"190\" rx=\"8\" fill=\"#FFFFFF\" stroke=\"#58AB9E\" stroke-width=\"2\"/>\n<rect x=\"200\" y=\"2095.4\" width=\"390\" height=\"42\" rx=\"8\" fill=\"#006C65\" stroke=\"none\" stroke-width=\"1\"/>\n<rect x=\"200\" y=\"2115.4\" width=\"390\" height=\"22\" rx=\"0\" fill=\"#006C65\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"213\" y=\"2123.4\" fill=\"#FFFFFF\" font-size=\"20\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">预警规则</text>\n<text x=\"577\" y=\"2123.4\" fill=\"#FFFFFF\" font-size=\"19\" font-weight=\"700\" text-anchor=\"end\" font-family=\"Consolas,monospace\">rules</text>\n<g data-field=\"id\"><title>规则号　INT AUTO_INCREMENT PRIMARY KEY</title>\n<text x=\"213\" y=\"2158.4\" fill=\"#006C65\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">P</text>\n<text x=\"256\" y=\"2158.4\" fill=\"#223A50\" font-size=\"16\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">规则号</text>\n<text x=\"578\" y=\"2158.4\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">id</text>\n</g>\n<rect x=\"202\" y=\"2164.4\" width=\"386\" height=\"23\" rx=\"0\" fill=\"#F4F7FA\" stroke=\"none\" stroke-width=\"1\"/>\n<g data-field=\"name\"><title>规则名称　VARCHAR(60) NOT NULL UNIQUE</title>\n<text x=\"213\" y=\"2181.4\" fill=\"#006C65\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">U</text>\n<text x=\"256\" y=\"2181.4\" fill=\"#223A50\" font-size=\"16\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">规则名称</text>\n<text x=\"578\" y=\"2181.4\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">name</text>\n</g>\n<g data-field=\"level_id\"><title>命中等级　TINYINT NOT NULL</title>\n<text x=\"213\" y=\"2204.4\" fill=\"#006C65\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">F</text>\n<text x=\"256\" y=\"2204.4\" fill=\"#223A50\" font-size=\"16\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">命中等级</text>\n<text x=\"578\" y=\"2204.4\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">level_id</text>\n</g>\n<rect x=\"202\" y=\"2210.4\" width=\"386\" height=\"23\" rx=\"0\" fill=\"#F4F7FA\" stroke=\"none\" stroke-width=\"1\"/>\n<g data-field=\"logic_mode\"><title>全部或任一　ENUM(&#x27;all&#x27;,&#x27;any&#x27;) NOT NULL</title>\n<text x=\"256\" y=\"2227.4\" fill=\"#223A50\" font-size=\"16\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">全部或任一</text>\n<text x=\"578\" y=\"2227.4\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">logic_mode</text>\n</g>\n<g data-field=\"enabled\"><title>是否启用　BOOLEAN NOT NULL DEFAULT TRUE</title>\n<text x=\"256\" y=\"2250.4\" fill=\"#223A50\" font-size=\"16\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">是否启用</text>\n<text x=\"578\" y=\"2250.4\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">enabled</text>\n</g>\n<rect x=\"202\" y=\"2256.4\" width=\"386\" height=\"23\" rx=\"0\" fill=\"#F4F7FA\" stroke=\"none\" stroke-width=\"1\"/>\n<g data-field=\"updated_at\"><title>修改时间　DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP</title>\n<text x=\"256\" y=\"2273.4\" fill=\"#223A50\" font-size=\"16\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">修改时间</text>\n<text x=\"578\" y=\"2273.4\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">updated_at</text>\n</g>\n</g>\n<g id=\"entity-levels\" data-key=\"levels\"><title>风险等级  以数值 1、2、3 依次表示黄色、橙色、红色风险。</title>\n<rect x=\"774\" y=\"2141.4\" width=\"390\" height=\"98\" rx=\"8\" fill=\"#FFFFFF\" stroke=\"#58AB9E\" stroke-width=\"2\"/>\n<rect x=\"774\" y=\"2141.4\" width=\"390\" height=\"42\" rx=\"8\" fill=\"#006C65\" stroke=\"none\" stroke-width=\"1\"/>\n<rect x=\"774\" y=\"2161.4\" width=\"390\" height=\"22\" rx=\"0\" fill=\"#006C65\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"787\" y=\"2169.4\" fill=\"#FFFFFF\" font-size=\"20\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">风险等级</text>\n<text x=\"1151\" y=\"2169.4\" fill=\"#FFFFFF\" font-size=\"19\" font-weight=\"700\" text-anchor=\"end\" font-family=\"Consolas,monospace\">levels</text>\n<g data-field=\"id\"><title>等级号　TINYINT PRIMARY KEY</title>\n<text x=\"787\" y=\"2204.4\" fill=\"#006C65\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">P</text>\n<text x=\"830\" y=\"2204.4\" fill=\"#223A50\" font-size=\"16\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">等级号</text>\n<text x=\"1152\" y=\"2204.4\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">id</text>\n</g>\n<rect x=\"776\" y=\"2210.4\" width=\"386\" height=\"23\" rx=\"0\" fill=\"#F4F7FA\" stroke=\"none\" stroke-width=\"1\"/>\n<g data-field=\"name\"><title>风险等级名　VARCHAR(20) NOT NULL UNIQUE</title>\n<text x=\"787\" y=\"2227.4\" fill=\"#006C65\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">U</text>\n<text x=\"830\" y=\"2227.4\" fill=\"#223A50\" font-size=\"16\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">风险等级名</text>\n<text x=\"1152\" y=\"2227.4\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">name</text>\n</g>\n</g>\n<g id=\"entity-rule_conditions\" data-key=\"rule_conditions\"><title>规则条件  将一项指标及其比较条件绑定到规则。同一规则不重复保存相同条件。</title>\n<rect x=\"774\" y=\"2489.7\" width=\"390\" height=\"167\" rx=\"8\" fill=\"#FFFFFF\" stroke=\"#58AB9E\" stroke-width=\"2\"/>\n<rect x=\"774\" y=\"2489.7\" width=\"390\" height=\"42\" rx=\"8\" fill=\"#006C65\" stroke=\"none\" stroke-width=\"1\"/>\n<rect x=\"774\" y=\"2509.7\" width=\"390\" height=\"22\" rx=\"0\" fill=\"#006C65\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"787\" y=\"2517.7\" fill=\"#FFFFFF\" font-size=\"20\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">规则条件</text>\n<text x=\"1151\" y=\"2517.7\" fill=\"#FFFFFF\" font-size=\"19\" font-weight=\"700\" text-anchor=\"end\" font-family=\"Consolas,monospace\">rule_conditions</text>\n<g data-field=\"id\"><title>条件号　INT AUTO_INCREMENT PRIMARY KEY</title>\n<text x=\"787\" y=\"2552.7\" fill=\"#006C65\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">P</text>\n<text x=\"830\" y=\"2552.7\" fill=\"#223A50\" font-size=\"16\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">条件号</text>\n<text x=\"1152\" y=\"2552.7\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">id</text>\n</g>\n<rect x=\"776\" y=\"2558.7\" width=\"386\" height=\"23\" rx=\"0\" fill=\"#F4F7FA\" stroke=\"none\" stroke-width=\"1\"/>\n<g data-field=\"rule_id\"><title>规则号　INT NOT NULL</title>\n<text x=\"787\" y=\"2575.7\" fill=\"#006C65\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">FU</text>\n<text x=\"830\" y=\"2575.7\" fill=\"#223A50\" font-size=\"16\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">规则号</text>\n<text x=\"1152\" y=\"2575.7\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">rule_id</text>\n</g>\n<g data-field=\"metric\"><title>指标代码　VARCHAR(16) NOT NULL</title>\n<text x=\"787\" y=\"2598.7\" fill=\"#006C65\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">FU</text>\n<text x=\"830\" y=\"2598.7\" fill=\"#223A50\" font-size=\"16\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">指标代码</text>\n<text x=\"1152\" y=\"2598.7\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">metric</text>\n</g>\n<rect x=\"776\" y=\"2604.7\" width=\"386\" height=\"23\" rx=\"0\" fill=\"#F4F7FA\" stroke=\"none\" stroke-width=\"1\"/>\n<g data-field=\"op\"><title>比较符　ENUM(&#x27;&lt;&#x27;,&#x27;&lt;=&#x27;,&#x27;=&#x27;,&#x27;&gt;=&#x27;,&#x27;&gt;&#x27;) NOT NULL</title>\n<text x=\"787\" y=\"2621.7\" fill=\"#006C65\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">U</text>\n<text x=\"830\" y=\"2621.7\" fill=\"#223A50\" font-size=\"16\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">比较符</text>\n<text x=\"1152\" y=\"2621.7\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">op</text>\n</g>\n<g data-field=\"threshold\"><title>阈值　DECIMAL(5,2) NOT NULL</title>\n<text x=\"787\" y=\"2644.7\" fill=\"#006C65\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">U</text>\n<text x=\"830\" y=\"2644.7\" fill=\"#223A50\" font-size=\"16\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">阈值</text>\n<text x=\"1152\" y=\"2644.7\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">threshold</text>\n</g>\n</g>\n<g id=\"entity-indicators\" data-key=\"indicators\"><title>指标字典  记录四种可用于条件比较的指标、单位和上限。</title>\n<rect x=\"1348\" y=\"2501.2\" width=\"390\" height=\"144\" rx=\"8\" fill=\"#FFFFFF\" stroke=\"#58AB9E\" stroke-width=\"2\"/>\n<rect x=\"1348\" y=\"2501.2\" width=\"390\" height=\"42\" rx=\"8\" fill=\"#006C65\" stroke=\"none\" stroke-width=\"1\"/>\n<rect x=\"1348\" y=\"2521.2\" width=\"390\" height=\"22\" rx=\"0\" fill=\"#006C65\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"1361\" y=\"2529.2\" fill=\"#FFFFFF\" font-size=\"20\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">指标字典</text>\n<text x=\"1725\" y=\"2529.2\" fill=\"#FFFFFF\" font-size=\"19\" font-weight=\"700\" text-anchor=\"end\" font-family=\"Consolas,monospace\">indicators</text>\n<g data-field=\"code\"><title>指标代码　VARCHAR(16) PRIMARY KEY</title>\n<text x=\"1361\" y=\"2564.2\" fill=\"#006C65\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">P</text>\n<text x=\"1404\" y=\"2564.2\" fill=\"#223A50\" font-size=\"16\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">指标代码</text>\n<text x=\"1726\" y=\"2564.2\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">code</text>\n</g>\n<rect x=\"1350\" y=\"2570.2\" width=\"386\" height=\"23\" rx=\"0\" fill=\"#F4F7FA\" stroke=\"none\" stroke-width=\"1\"/>\n<g data-field=\"name\"><title>指标名称　VARCHAR(30) NOT NULL UNIQUE</title>\n<text x=\"1361\" y=\"2587.2\" fill=\"#006C65\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">U</text>\n<text x=\"1404\" y=\"2587.2\" fill=\"#223A50\" font-size=\"16\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">指标名称</text>\n<text x=\"1726\" y=\"2587.2\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">name</text>\n</g>\n<g data-field=\"max_value\"><title>上限　DECIMAL(5,2) NOT NULL</title>\n<text x=\"1404\" y=\"2610.2\" fill=\"#223A50\" font-size=\"16\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">上限</text>\n<text x=\"1726\" y=\"2610.2\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">max_value</text>\n</g>\n<rect x=\"1350\" y=\"2616.2\" width=\"386\" height=\"23\" rx=\"0\" fill=\"#F4F7FA\" stroke=\"none\" stroke-width=\"1\"/>\n<g data-field=\"unit\"><title>单位　VARCHAR(8) NOT NULL</title>\n<text x=\"1404\" y=\"2633.2\" fill=\"#223A50\" font-size=\"16\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">单位</text>\n<text x=\"1726\" y=\"2633.2\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">unit</text>\n</g>\n</g>\n<g id=\"entity-measures\" data-key=\"measures\"><title>帮扶措施  可在派发时选择的帮扶措施目录。</title>\n<rect x=\"2496\" y=\"2321.2\" width=\"390\" height=\"98\" rx=\"8\" fill=\"#FFFFFF\" stroke=\"#A58ED0\" stroke-width=\"2\"/>\n<rect x=\"2496\" y=\"2321.2\" width=\"390\" height=\"42\" rx=\"8\" fill=\"#6042A2\" stroke=\"none\" stroke-width=\"1\"/>\n<rect x=\"2496\" y=\"2341.2\" width=\"390\" height=\"22\" rx=\"0\" fill=\"#6042A2\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"2509\" y=\"2349.2\" fill=\"#FFFFFF\" font-size=\"20\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">帮扶措施</text>\n<text x=\"2873\" y=\"2349.2\" fill=\"#FFFFFF\" font-size=\"19\" font-weight=\"700\" text-anchor=\"end\" font-family=\"Consolas,monospace\">measures</text>\n<g data-field=\"id\"><title>措施号　INT AUTO_INCREMENT PRIMARY KEY</title>\n<text x=\"2509\" y=\"2384.2\" fill=\"#6042A2\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">P</text>\n<text x=\"2552\" y=\"2384.2\" fill=\"#223A50\" font-size=\"16\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">措施号</text>\n<text x=\"2874\" y=\"2384.2\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">id</text>\n</g>\n<rect x=\"2498\" y=\"2390.2\" width=\"386\" height=\"23\" rx=\"0\" fill=\"#F4F7FA\" stroke=\"none\" stroke-width=\"1\"/>\n<g data-field=\"name\"><title>措施名　VARCHAR(60) NOT NULL UNIQUE</title>\n<text x=\"2509\" y=\"2407.2\" fill=\"#6042A2\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">U</text>\n<text x=\"2552\" y=\"2407.2\" fill=\"#223A50\" font-size=\"16\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">措施名</text>\n<text x=\"2874\" y=\"2407.2\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">name</text>\n</g>\n</g>\n<g id=\"entity-records\" data-key=\"records\"><title>跟踪记录  帮扶人追加的过程记录，每条记录包含当时的完成进度。</title>\n<rect x=\"3070\" y=\"2286.7\" width=\"390\" height=\"167\" rx=\"8\" fill=\"#FFFFFF\" stroke=\"#A58ED0\" stroke-width=\"2\"/>\n<rect x=\"3070\" y=\"2286.7\" width=\"390\" height=\"42\" rx=\"8\" fill=\"#6042A2\" stroke=\"none\" stroke-width=\"1\"/>\n<rect x=\"3070\" y=\"2306.7\" width=\"390\" height=\"22\" rx=\"0\" fill=\"#6042A2\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"3083\" y=\"2314.7\" fill=\"#FFFFFF\" font-size=\"20\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">跟踪记录</text>\n<text x=\"3447\" y=\"2314.7\" fill=\"#FFFFFF\" font-size=\"19\" font-weight=\"700\" text-anchor=\"end\" font-family=\"Consolas,monospace\">records</text>\n<g data-field=\"id\"><title>记录号　INT AUTO_INCREMENT PRIMARY KEY</title>\n<text x=\"3083\" y=\"2349.7\" fill=\"#6042A2\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">P</text>\n<text x=\"3126\" y=\"2349.7\" fill=\"#223A50\" font-size=\"16\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">记录号</text>\n<text x=\"3448\" y=\"2349.7\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">id</text>\n</g>\n<rect x=\"3072\" y=\"2355.7\" width=\"386\" height=\"23\" rx=\"0\" fill=\"#F4F7FA\" stroke=\"none\" stroke-width=\"1\"/>\n<g data-field=\"assignment_id\"><title>派发号　INT NOT NULL</title>\n<text x=\"3083\" y=\"2372.7\" fill=\"#6042A2\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">F</text>\n<text x=\"3126\" y=\"2372.7\" fill=\"#223A50\" font-size=\"16\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">派发号</text>\n<text x=\"3448\" y=\"2372.7\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">assignment_id</text>\n</g>\n<g data-field=\"content\"><title>跟踪内容　VARCHAR(500) NOT NULL</title>\n<text x=\"3126\" y=\"2395.7\" fill=\"#223A50\" font-size=\"16\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">跟踪内容</text>\n<text x=\"3448\" y=\"2395.7\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">content</text>\n</g>\n<rect x=\"3072\" y=\"2401.7\" width=\"386\" height=\"23\" rx=\"0\" fill=\"#F4F7FA\" stroke=\"none\" stroke-width=\"1\"/>\n<g data-field=\"progress\"><title>进度百分数　TINYINT NOT NULL</title>\n<text x=\"3126\" y=\"2418.7\" fill=\"#223A50\" font-size=\"16\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">进度百分数</text>\n<text x=\"3448\" y=\"2418.7\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">progress</text>\n</g>\n<g data-field=\"created_at\"><title>记录时间　DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP</title>\n<text x=\"3126\" y=\"2441.7\" fill=\"#223A50\" font-size=\"16\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">记录时间</text>\n<text x=\"3448\" y=\"2441.7\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">created_at</text>\n</g>\n</g>\n<g id=\"entity-feedback\" data-key=\"feedback\"><title>学生反馈  由被帮扶学生提交，评分范围为 1 到 5。</title>\n<rect x=\"3644\" y=\"2286.7\" width=\"390\" height=\"167\" rx=\"8\" fill=\"#FFFFFF\" stroke=\"#A58ED0\" stroke-width=\"2\"/>\n<rect x=\"3644\" y=\"2286.7\" width=\"390\" height=\"42\" rx=\"8\" fill=\"#6042A2\" stroke=\"none\" stroke-width=\"1\"/>\n<rect x=\"3644\" y=\"2306.7\" width=\"390\" height=\"22\" rx=\"0\" fill=\"#6042A2\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"3657\" y=\"2314.7\" fill=\"#FFFFFF\" font-size=\"20\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">学生反馈</text>\n<text x=\"4021\" y=\"2314.7\" fill=\"#FFFFFF\" font-size=\"19\" font-weight=\"700\" text-anchor=\"end\" font-family=\"Consolas,monospace\">feedback</text>\n<g data-field=\"id\"><title>反馈号　INT AUTO_INCREMENT PRIMARY KEY</title>\n<text x=\"3657\" y=\"2349.7\" fill=\"#6042A2\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">P</text>\n<text x=\"3700\" y=\"2349.7\" fill=\"#223A50\" font-size=\"16\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">反馈号</text>\n<text x=\"4022\" y=\"2349.7\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">id</text>\n</g>\n<rect x=\"3646\" y=\"2355.7\" width=\"386\" height=\"23\" rx=\"0\" fill=\"#F4F7FA\" stroke=\"none\" stroke-width=\"1\"/>\n<g data-field=\"assignment_id\"><title>派发号　INT NOT NULL</title>\n<text x=\"3657\" y=\"2372.7\" fill=\"#6042A2\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">F</text>\n<text x=\"3700\" y=\"2372.7\" fill=\"#223A50\" font-size=\"16\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">派发号</text>\n<text x=\"4022\" y=\"2372.7\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">assignment_id</text>\n</g>\n<g data-field=\"content\"><title>反馈内容　VARCHAR(500) NOT NULL</title>\n<text x=\"3700\" y=\"2395.7\" fill=\"#223A50\" font-size=\"16\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">反馈内容</text>\n<text x=\"4022\" y=\"2395.7\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">content</text>\n</g>\n<rect x=\"3646\" y=\"2401.7\" width=\"386\" height=\"23\" rx=\"0\" fill=\"#F4F7FA\" stroke=\"none\" stroke-width=\"1\"/>\n<g data-field=\"rating\"><title>满意度　TINYINT NOT NULL</title>\n<text x=\"3700\" y=\"2418.7\" fill=\"#223A50\" font-size=\"16\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">满意度</text>\n<text x=\"4022\" y=\"2418.7\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">rating</text>\n</g>\n<g data-field=\"created_at\"><title>提交时间　DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP</title>\n<text x=\"3700\" y=\"2441.7\" fill=\"#223A50\" font-size=\"16\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">提交时间</text>\n<text x=\"4022\" y=\"2441.7\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">created_at</text>\n</g>\n</g>\n<polyline points=\"54,2743 4066,2743\" stroke=\"#DCE5ED\" stroke-width=\"2\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"57,2781 119,2781\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"65,2773 65,2789\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"72,2773 72,2789\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<text x=\"134\" y=\"2789\" fill=\"#49647A\" font-size=\"22\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">恰好 1</text>\n<polyline points=\"244,2781 306,2781\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"252,2773 252,2789\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<circle cx=\"265\" cy=\"2781\" r=\"5.5\" fill=\"#FFFFFF\" stroke=\"#526B80\" stroke-width=\"2.5\"/>\n<text x=\"321\" y=\"2789\" fill=\"#49647A\" font-size=\"22\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">0 或 1</text>\n<polyline points=\"431,2781 493,2781\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"431,2773 445,2781 431,2789\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<circle cx=\"452\" cy=\"2781\" r=\"5.5\" fill=\"#FFFFFF\" stroke=\"#526B80\" stroke-width=\"2.5\"/>\n<text x=\"508\" y=\"2789\" fill=\"#49647A\" font-size=\"22\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">0 或多条</text>\n<text x=\"784\" y=\"2789\" fill=\"#49647A\" font-size=\"22\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">从双竖线端读向圆圈端。连线交叉处没有连接。</text>\n<text x=\"784\" y=\"2830\" fill=\"#49647A\" font-size=\"22\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">唯一键成员可能组成联合约束。完整列定义、检查条件、引用列及索引顺序见数据字典。</text>\n</svg>\n",
    "LDM_detail": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"1556\" height=\"884\" viewBox=\"0 0 1556 884\">\n<rect x=\"0\" y=\"0\" width=\"1556\" height=\"884\" rx=\"0\" fill=\"#FFFFFF\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"50\" y=\"44\" fill=\"#162F45\" font-size=\"27\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">逻辑模型    从预警派发到解除审批</text>\n<text x=\"1514\" y=\"44\" fill=\"#49647A\" font-size=\"18\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">P 主键　 F 外键　 U 唯一键成员　? 可空</text>\n<polyline points=\"49,63 1514,63\" stroke=\"#DCE5ED\" stroke-width=\"2\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<g id=\"relation-fk_assign_alert\" data-from=\"alerts\" data-to=\"assignments\"><title>fk_assign_alert   alerts → assignments</title>\n<polyline points=\"441,261 583,261\" stroke=\"#FFFFFF\" stroke-width=\"11\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"441,261 583,261\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"449,253 449,269\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"456,253 456,269\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"575,269 575,253\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<circle cx=\"562\" cy=\"261\" r=\"5.5\" fill=\"#FFFFFF\" stroke=\"#526B80\" stroke-width=\"2.5\"/>\n</g>\n<g id=\"relation-fk_record_assignment\" data-from=\"assignments\" data-to=\"records\"><title>fk_record_assignment   assignments → records</title>\n<polyline points=\"973,261 1115,261\" stroke=\"#FFFFFF\" stroke-width=\"11\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"973,261 1115,261\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"981,253 981,269\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"988,253 988,269\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"1115,269 1101,261 1115,253\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<circle cx=\"1094\" cy=\"261\" r=\"5.5\" fill=\"#FFFFFF\" stroke=\"#526B80\" stroke-width=\"2.5\"/>\n</g>\n<g id=\"relation-fk_feedback_assignment\" data-from=\"assignments\" data-to=\"feedback\"><title>fk_feedback_assignment   assignments → feedback</title>\n<polyline points=\"868.44,379 868.44,472.12 1310,472.12 1310,583.5\" stroke=\"#FFFFFF\" stroke-width=\"11\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"868.44,379 868.44,472.12 1310,472.12 1310,583.5\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"876.44,387 860.44,387\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"876.44,394 860.44,394\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"1302,583.5 1310,569.5 1318,583.5\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<circle cx=\"1310\" cy=\"562.5\" r=\"5.5\" fill=\"#FFFFFF\" stroke=\"#526B80\" stroke-width=\"2.5\"/>\n</g>\n<g id=\"relation-fk_eval_assignment\" data-from=\"assignments\" data-to=\"evaluations\"><title>fk_eval_assignment   assignments → evaluations</title>\n<polyline points=\"778,379 778,583.5\" stroke=\"#FFFFFF\" stroke-width=\"11\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"778,379 778,583.5\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"786,387 770,387\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"786,394 770,394\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"770,583.5 778,569.5 786,583.5\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<circle cx=\"778\" cy=\"562.5\" r=\"5.5\" fill=\"#FFFFFF\" stroke=\"#526B80\" stroke-width=\"2.5\"/>\n</g>\n<g id=\"relation-fk_review_eval\" data-from=\"evaluations\" data-to=\"reviews\"><title>fk_review_eval   evaluations → reviews</title>\n<polyline points=\"583,667 441,667\" stroke=\"#FFFFFF\" stroke-width=\"11\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"583,667 441,667\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"575,675 575,659\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"568,675 568,659\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"449,659 449,675\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<circle cx=\"462\" cy=\"667\" r=\"5.5\" fill=\"#FFFFFF\" stroke=\"#526B80\" stroke-width=\"2.5\"/>\n</g>\n<rect x=\"487\" y=\"246\" width=\"50\" height=\"30\" rx=\"0\" fill=\"#FFFFFF\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"512\" y=\"268\" fill=\"#49647A\" font-size=\"19\" font-weight=\"700\" text-anchor=\"middle\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">安排</text>\n<rect x=\"1019\" y=\"246\" width=\"50\" height=\"30\" rx=\"0\" fill=\"#FFFFFF\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"1044\" y=\"268\" fill=\"#49647A\" font-size=\"19\" font-weight=\"700\" text-anchor=\"middle\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">跟踪</text>\n<rect x=\"1064.22\" y=\"457.12\" width=\"50\" height=\"30\" rx=\"0\" fill=\"#FFFFFF\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"1089.22\" y=\"479.12\" fill=\"#49647A\" font-size=\"19\" font-weight=\"700\" text-anchor=\"middle\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">反馈</text>\n<rect x=\"753\" y=\"466.25\" width=\"50\" height=\"30\" rx=\"0\" fill=\"#FFFFFF\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"778\" y=\"488.25\" fill=\"#49647A\" font-size=\"19\" font-weight=\"700\" text-anchor=\"middle\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">评估</text>\n<rect x=\"487\" y=\"652\" width=\"50\" height=\"30\" rx=\"0\" fill=\"#FFFFFF\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"512\" y=\"674\" fill=\"#49647A\" font-size=\"19\" font-weight=\"700\" text-anchor=\"middle\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">送审</text>\n<g id=\"entity-alerts\" data-key=\"alerts\"><title>预警单  每名学生每学期至多一单。复合外键保证定级所用快照与学生、学期一致。</title>\n<rect x=\"51\" y=\"120\" width=\"390\" height=\"282\" rx=\"8\" fill=\"#FFFFFF\" stroke=\"#D49C65\" stroke-width=\"2\"/>\n<rect x=\"51\" y=\"120\" width=\"390\" height=\"42\" rx=\"8\" fill=\"#A04916\" stroke=\"none\" stroke-width=\"1\"/>\n<rect x=\"51\" y=\"140\" width=\"390\" height=\"22\" rx=\"0\" fill=\"#A04916\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"64\" y=\"148\" fill=\"#FFFFFF\" font-size=\"20\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">预警单</text>\n<text x=\"428\" y=\"148\" fill=\"#FFFFFF\" font-size=\"19\" font-weight=\"700\" text-anchor=\"end\" font-family=\"Consolas,monospace\">alerts</text>\n<g data-field=\"id\"><title>预警号　INT AUTO_INCREMENT PRIMARY KEY</title>\n<text x=\"64\" y=\"183\" fill=\"#A04916\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">P</text>\n<text x=\"107\" y=\"183\" fill=\"#223A50\" font-size=\"16\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">预警号</text>\n<text x=\"429\" y=\"183\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">id</text>\n</g>\n<rect x=\"53\" y=\"189\" width=\"386\" height=\"23\" rx=\"0\" fill=\"#F4F7FA\" stroke=\"none\" stroke-width=\"1\"/>\n<g data-field=\"student_id\"><title>学生号　INT NOT NULL</title>\n<text x=\"64\" y=\"206\" fill=\"#A04916\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">FU</text>\n<text x=\"107\" y=\"206\" fill=\"#223A50\" font-size=\"16\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">学生号</text>\n<text x=\"429\" y=\"206\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">student_id</text>\n</g>\n<g data-field=\"term_id\"><title>学期号　INT NOT NULL</title>\n<text x=\"64\" y=\"229\" fill=\"#A04916\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">FU</text>\n<text x=\"107\" y=\"229\" fill=\"#223A50\" font-size=\"16\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">学期号</text>\n<text x=\"429\" y=\"229\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">term_id</text>\n</g>\n<rect x=\"53\" y=\"235\" width=\"386\" height=\"23\" rx=\"0\" fill=\"#F4F7FA\" stroke=\"none\" stroke-width=\"1\"/>\n<g data-field=\"level_id\"><title>当前等级　TINYINT NOT NULL</title>\n<text x=\"64\" y=\"252\" fill=\"#A04916\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">F</text>\n<text x=\"107\" y=\"252\" fill=\"#223A50\" font-size=\"16\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">当前等级</text>\n<text x=\"429\" y=\"252\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">level_id</text>\n</g>\n<g data-field=\"snapshot_id\"><title>定级快照号　INT NOT NULL</title>\n<text x=\"64\" y=\"275\" fill=\"#A04916\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">F</text>\n<text x=\"107\" y=\"275\" fill=\"#223A50\" font-size=\"16\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">定级快照号</text>\n<text x=\"429\" y=\"275\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">snapshot_id</text>\n</g>\n<rect x=\"53\" y=\"281\" width=\"386\" height=\"23\" rx=\"0\" fill=\"#F4F7FA\" stroke=\"none\" stroke-width=\"1\"/>\n<g data-field=\"status\"><title>处理状态　ENUM(&#x27;pending&#x27;,&#x27;active&#x27;,&#x27;review&#x27;,&#x27;closed&#x27;) NOT NULL DEFAULT &#x27;pending&#x27;</title>\n<text x=\"107\" y=\"298\" fill=\"#223A50\" font-size=\"16\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">处理状态</text>\n<text x=\"429\" y=\"298\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">status</text>\n</g>\n<g data-field=\"reason\"><title>预警原因　VARCHAR(500) NOT NULL</title>\n<text x=\"107\" y=\"321\" fill=\"#223A50\" font-size=\"16\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">预警原因</text>\n<text x=\"429\" y=\"321\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">reason</text>\n</g>\n<rect x=\"53\" y=\"327\" width=\"386\" height=\"23\" rx=\"0\" fill=\"#F4F7FA\" stroke=\"none\" stroke-width=\"1\"/>\n<g data-field=\"created_at\"><title>预警时间　DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP</title>\n<text x=\"107\" y=\"344\" fill=\"#223A50\" font-size=\"16\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">预警时间</text>\n<text x=\"429\" y=\"344\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">created_at</text>\n</g>\n<g data-field=\"updated_at\"><title>更新时间　DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP</title>\n<text x=\"107\" y=\"367\" fill=\"#223A50\" font-size=\"16\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">更新时间</text>\n<text x=\"429\" y=\"367\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">updated_at</text>\n</g>\n<rect x=\"53\" y=\"373\" width=\"386\" height=\"23\" rx=\"0\" fill=\"#F4F7FA\" stroke=\"none\" stroke-width=\"1\"/>\n<g data-field=\"closed_at\"><title>解除时间　DATETIME NULL</title>\n<text x=\"64\" y=\"390\" fill=\"#A04916\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">?</text>\n<text x=\"107\" y=\"390\" fill=\"#223A50\" font-size=\"16\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">解除时间</text>\n<text x=\"429\" y=\"390\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">closed_at</text>\n</g>\n</g>\n<g id=\"entity-assignments\" data-key=\"assignments\"><title>派发单  一个预警单至多派发一次。派发单指定帮扶人、措施、计划和截止日期。</title>\n<rect x=\"583\" y=\"143\" width=\"390\" height=\"236\" rx=\"8\" fill=\"#FFFFFF\" stroke=\"#A58ED0\" stroke-width=\"2\"/>\n<rect x=\"583\" y=\"143\" width=\"390\" height=\"42\" rx=\"8\" fill=\"#6042A2\" stroke=\"none\" stroke-width=\"1\"/>\n<rect x=\"583\" y=\"163\" width=\"390\" height=\"22\" rx=\"0\" fill=\"#6042A2\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"596\" y=\"171\" fill=\"#FFFFFF\" font-size=\"20\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">派发单</text>\n<text x=\"960\" y=\"171\" fill=\"#FFFFFF\" font-size=\"19\" font-weight=\"700\" text-anchor=\"end\" font-family=\"Consolas,monospace\">assignments</text>\n<g data-field=\"id\"><title>派发号　INT AUTO_INCREMENT PRIMARY KEY</title>\n<text x=\"596\" y=\"206\" fill=\"#6042A2\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">P</text>\n<text x=\"639\" y=\"206\" fill=\"#223A50\" font-size=\"16\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">派发号</text>\n<text x=\"961\" y=\"206\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">id</text>\n</g>\n<rect x=\"585\" y=\"212\" width=\"386\" height=\"23\" rx=\"0\" fill=\"#F4F7FA\" stroke=\"none\" stroke-width=\"1\"/>\n<g data-field=\"alert_id\"><title>预警号　INT NOT NULL UNIQUE</title>\n<text x=\"596\" y=\"229\" fill=\"#6042A2\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">FU</text>\n<text x=\"639\" y=\"229\" fill=\"#223A50\" font-size=\"16\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">预警号</text>\n<text x=\"961\" y=\"229\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">alert_id</text>\n</g>\n<g data-field=\"mentor_id\"><title>帮扶人　INT NOT NULL</title>\n<text x=\"596\" y=\"252\" fill=\"#6042A2\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">F</text>\n<text x=\"639\" y=\"252\" fill=\"#223A50\" font-size=\"16\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">帮扶人</text>\n<text x=\"961\" y=\"252\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">mentor_id</text>\n</g>\n<rect x=\"585\" y=\"258\" width=\"386\" height=\"23\" rx=\"0\" fill=\"#F4F7FA\" stroke=\"none\" stroke-width=\"1\"/>\n<g data-field=\"measure_id\"><title>措施号　INT NOT NULL</title>\n<text x=\"596\" y=\"275\" fill=\"#6042A2\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">F</text>\n<text x=\"639\" y=\"275\" fill=\"#223A50\" font-size=\"16\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">措施号</text>\n<text x=\"961\" y=\"275\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">measure_id</text>\n</g>\n<g data-field=\"assigned_by\"><title>派发人　INT NOT NULL</title>\n<text x=\"596\" y=\"298\" fill=\"#6042A2\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">F</text>\n<text x=\"639\" y=\"298\" fill=\"#223A50\" font-size=\"16\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">派发人</text>\n<text x=\"961\" y=\"298\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">assigned_by</text>\n</g>\n<rect x=\"585\" y=\"304\" width=\"386\" height=\"23\" rx=\"0\" fill=\"#F4F7FA\" stroke=\"none\" stroke-width=\"1\"/>\n<g data-field=\"plan\"><title>帮扶计划　VARCHAR(500) NOT NULL</title>\n<text x=\"639\" y=\"321\" fill=\"#223A50\" font-size=\"16\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">帮扶计划</text>\n<text x=\"961\" y=\"321\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">plan</text>\n</g>\n<g data-field=\"due_date\"><title>计划截止日　DATE NOT NULL</title>\n<text x=\"639\" y=\"344\" fill=\"#223A50\" font-size=\"16\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">计划截止日</text>\n<text x=\"961\" y=\"344\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">due_date</text>\n</g>\n<rect x=\"585\" y=\"350\" width=\"386\" height=\"23\" rx=\"0\" fill=\"#F4F7FA\" stroke=\"none\" stroke-width=\"1\"/>\n<g data-field=\"created_at\"><title>派发时间　DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP</title>\n<text x=\"639\" y=\"367\" fill=\"#223A50\" font-size=\"16\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">派发时间</text>\n<text x=\"961\" y=\"367\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">created_at</text>\n</g>\n</g>\n<g id=\"entity-records\" data-key=\"records\"><title>跟踪记录  帮扶人追加的过程记录，每条记录包含当时的完成进度。</title>\n<rect x=\"1115\" y=\"177.5\" width=\"390\" height=\"167\" rx=\"8\" fill=\"#FFFFFF\" stroke=\"#A58ED0\" stroke-width=\"2\"/>\n<rect x=\"1115\" y=\"177.5\" width=\"390\" height=\"42\" rx=\"8\" fill=\"#6042A2\" stroke=\"none\" stroke-width=\"1\"/>\n<rect x=\"1115\" y=\"197.5\" width=\"390\" height=\"22\" rx=\"0\" fill=\"#6042A2\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"1128\" y=\"205.5\" fill=\"#FFFFFF\" font-size=\"20\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">跟踪记录</text>\n<text x=\"1492\" y=\"205.5\" fill=\"#FFFFFF\" font-size=\"19\" font-weight=\"700\" text-anchor=\"end\" font-family=\"Consolas,monospace\">records</text>\n<g data-field=\"id\"><title>记录号　INT AUTO_INCREMENT PRIMARY KEY</title>\n<text x=\"1128\" y=\"240.5\" fill=\"#6042A2\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">P</text>\n<text x=\"1171\" y=\"240.5\" fill=\"#223A50\" font-size=\"16\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">记录号</text>\n<text x=\"1493\" y=\"240.5\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">id</text>\n</g>\n<rect x=\"1117\" y=\"246.5\" width=\"386\" height=\"23\" rx=\"0\" fill=\"#F4F7FA\" stroke=\"none\" stroke-width=\"1\"/>\n<g data-field=\"assignment_id\"><title>派发号　INT NOT NULL</title>\n<text x=\"1128\" y=\"263.5\" fill=\"#6042A2\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">F</text>\n<text x=\"1171\" y=\"263.5\" fill=\"#223A50\" font-size=\"16\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">派发号</text>\n<text x=\"1493\" y=\"263.5\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">assignment_id</text>\n</g>\n<g data-field=\"content\"><title>跟踪内容　VARCHAR(500) NOT NULL</title>\n<text x=\"1171\" y=\"286.5\" fill=\"#223A50\" font-size=\"16\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">跟踪内容</text>\n<text x=\"1493\" y=\"286.5\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">content</text>\n</g>\n<rect x=\"1117\" y=\"292.5\" width=\"386\" height=\"23\" rx=\"0\" fill=\"#F4F7FA\" stroke=\"none\" stroke-width=\"1\"/>\n<g data-field=\"progress\"><title>进度百分数　TINYINT NOT NULL</title>\n<text x=\"1171\" y=\"309.5\" fill=\"#223A50\" font-size=\"16\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">进度百分数</text>\n<text x=\"1493\" y=\"309.5\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">progress</text>\n</g>\n<g data-field=\"created_at\"><title>记录时间　DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP</title>\n<text x=\"1171\" y=\"332.5\" fill=\"#223A50\" font-size=\"16\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">记录时间</text>\n<text x=\"1493\" y=\"332.5\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">created_at</text>\n</g>\n</g>\n<g id=\"entity-reviews\" data-key=\"reviews\"><title>解除审批  每份评估至多对应一次审批，保留审批人、时间、决定和意见。</title>\n<rect x=\"51\" y=\"572\" width=\"390\" height=\"190\" rx=\"8\" fill=\"#FFFFFF\" stroke=\"#A58ED0\" stroke-width=\"2\"/>\n<rect x=\"51\" y=\"572\" width=\"390\" height=\"42\" rx=\"8\" fill=\"#6042A2\" stroke=\"none\" stroke-width=\"1\"/>\n<rect x=\"51\" y=\"592\" width=\"390\" height=\"22\" rx=\"0\" fill=\"#6042A2\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"64\" y=\"600\" fill=\"#FFFFFF\" font-size=\"20\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">解除审批</text>\n<text x=\"428\" y=\"600\" fill=\"#FFFFFF\" font-size=\"19\" font-weight=\"700\" text-anchor=\"end\" font-family=\"Consolas,monospace\">reviews</text>\n<g data-field=\"id\"><title>审批号　INT AUTO_INCREMENT PRIMARY KEY</title>\n<text x=\"64\" y=\"635\" fill=\"#6042A2\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">P</text>\n<text x=\"107\" y=\"635\" fill=\"#223A50\" font-size=\"16\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">审批号</text>\n<text x=\"429\" y=\"635\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">id</text>\n</g>\n<rect x=\"53\" y=\"641\" width=\"386\" height=\"23\" rx=\"0\" fill=\"#F4F7FA\" stroke=\"none\" stroke-width=\"1\"/>\n<g data-field=\"evaluation_id\"><title>评估号　INT NOT NULL UNIQUE</title>\n<text x=\"64\" y=\"658\" fill=\"#6042A2\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">FU</text>\n<text x=\"107\" y=\"658\" fill=\"#223A50\" font-size=\"16\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">评估号</text>\n<text x=\"429\" y=\"658\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">evaluation_id</text>\n</g>\n<g data-field=\"reviewer_id\"><title>审批人　INT NOT NULL</title>\n<text x=\"64\" y=\"681\" fill=\"#6042A2\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">F</text>\n<text x=\"107\" y=\"681\" fill=\"#223A50\" font-size=\"16\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">审批人</text>\n<text x=\"429\" y=\"681\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">reviewer_id</text>\n</g>\n<rect x=\"53\" y=\"687\" width=\"386\" height=\"23\" rx=\"0\" fill=\"#F4F7FA\" stroke=\"none\" stroke-width=\"1\"/>\n<g data-field=\"decision\"><title>审批决定　ENUM(&#x27;approve&#x27;,&#x27;reject&#x27;) NOT NULL</title>\n<text x=\"107\" y=\"704\" fill=\"#223A50\" font-size=\"16\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">审批决定</text>\n<text x=\"429\" y=\"704\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">decision</text>\n</g>\n<g data-field=\"comment\"><title>审批意见　VARCHAR(500) NOT NULL</title>\n<text x=\"107\" y=\"727\" fill=\"#223A50\" font-size=\"16\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">审批意见</text>\n<text x=\"429\" y=\"727\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">comment</text>\n</g>\n<rect x=\"53\" y=\"733\" width=\"386\" height=\"23\" rx=\"0\" fill=\"#F4F7FA\" stroke=\"none\" stroke-width=\"1\"/>\n<g data-field=\"created_at\"><title>审批时间　DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP</title>\n<text x=\"107\" y=\"750\" fill=\"#223A50\" font-size=\"16\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">审批时间</text>\n<text x=\"429\" y=\"750\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">created_at</text>\n</g>\n</g>\n<g id=\"entity-evaluations\" data-key=\"evaluations\"><title>效果评估  帮扶人申请解除预警时提交，驳回后可再次评估。</title>\n<rect x=\"583\" y=\"583.5\" width=\"390\" height=\"167\" rx=\"8\" fill=\"#FFFFFF\" stroke=\"#A58ED0\" stroke-width=\"2\"/>\n<rect x=\"583\" y=\"583.5\" width=\"390\" height=\"42\" rx=\"8\" fill=\"#6042A2\" stroke=\"none\" stroke-width=\"1\"/>\n<rect x=\"583\" y=\"603.5\" width=\"390\" height=\"22\" rx=\"0\" fill=\"#6042A2\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"596\" y=\"611.5\" fill=\"#FFFFFF\" font-size=\"20\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">效果评估</text>\n<text x=\"960\" y=\"611.5\" fill=\"#FFFFFF\" font-size=\"19\" font-weight=\"700\" text-anchor=\"end\" font-family=\"Consolas,monospace\">evaluations</text>\n<g data-field=\"id\"><title>评估号　INT AUTO_INCREMENT PRIMARY KEY</title>\n<text x=\"596\" y=\"646.5\" fill=\"#6042A2\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">P</text>\n<text x=\"639\" y=\"646.5\" fill=\"#223A50\" font-size=\"16\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">评估号</text>\n<text x=\"961\" y=\"646.5\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">id</text>\n</g>\n<rect x=\"585\" y=\"652.5\" width=\"386\" height=\"23\" rx=\"0\" fill=\"#F4F7FA\" stroke=\"none\" stroke-width=\"1\"/>\n<g data-field=\"assignment_id\"><title>派发号　INT NOT NULL</title>\n<text x=\"596\" y=\"669.5\" fill=\"#6042A2\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">F</text>\n<text x=\"639\" y=\"669.5\" fill=\"#223A50\" font-size=\"16\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">派发号</text>\n<text x=\"961\" y=\"669.5\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">assignment_id</text>\n</g>\n<g data-field=\"summary\"><title>评估说明　VARCHAR(500) NOT NULL</title>\n<text x=\"639\" y=\"692.5\" fill=\"#223A50\" font-size=\"16\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">评估说明</text>\n<text x=\"961\" y=\"692.5\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">summary</text>\n</g>\n<rect x=\"585\" y=\"698.5\" width=\"386\" height=\"23\" rx=\"0\" fill=\"#F4F7FA\" stroke=\"none\" stroke-width=\"1\"/>\n<g data-field=\"score\"><title>效果评分　TINYINT NOT NULL</title>\n<text x=\"639\" y=\"715.5\" fill=\"#223A50\" font-size=\"16\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">效果评分</text>\n<text x=\"961\" y=\"715.5\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">score</text>\n</g>\n<g data-field=\"created_at\"><title>申请时间　DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP</title>\n<text x=\"639\" y=\"738.5\" fill=\"#223A50\" font-size=\"16\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">申请时间</text>\n<text x=\"961\" y=\"738.5\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">created_at</text>\n</g>\n</g>\n<g id=\"entity-feedback\" data-key=\"feedback\"><title>学生反馈  由被帮扶学生提交，评分范围为 1 到 5。</title>\n<rect x=\"1115\" y=\"583.5\" width=\"390\" height=\"167\" rx=\"8\" fill=\"#FFFFFF\" stroke=\"#A58ED0\" stroke-width=\"2\"/>\n<rect x=\"1115\" y=\"583.5\" width=\"390\" height=\"42\" rx=\"8\" fill=\"#6042A2\" stroke=\"none\" stroke-width=\"1\"/>\n<rect x=\"1115\" y=\"603.5\" width=\"390\" height=\"22\" rx=\"0\" fill=\"#6042A2\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"1128\" y=\"611.5\" fill=\"#FFFFFF\" font-size=\"20\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">学生反馈</text>\n<text x=\"1492\" y=\"611.5\" fill=\"#FFFFFF\" font-size=\"19\" font-weight=\"700\" text-anchor=\"end\" font-family=\"Consolas,monospace\">feedback</text>\n<g data-field=\"id\"><title>反馈号　INT AUTO_INCREMENT PRIMARY KEY</title>\n<text x=\"1128\" y=\"646.5\" fill=\"#6042A2\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">P</text>\n<text x=\"1171\" y=\"646.5\" fill=\"#223A50\" font-size=\"16\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">反馈号</text>\n<text x=\"1493\" y=\"646.5\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">id</text>\n</g>\n<rect x=\"1117\" y=\"652.5\" width=\"386\" height=\"23\" rx=\"0\" fill=\"#F4F7FA\" stroke=\"none\" stroke-width=\"1\"/>\n<g data-field=\"assignment_id\"><title>派发号　INT NOT NULL</title>\n<text x=\"1128\" y=\"669.5\" fill=\"#6042A2\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">F</text>\n<text x=\"1171\" y=\"669.5\" fill=\"#223A50\" font-size=\"16\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">派发号</text>\n<text x=\"1493\" y=\"669.5\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">assignment_id</text>\n</g>\n<g data-field=\"content\"><title>反馈内容　VARCHAR(500) NOT NULL</title>\n<text x=\"1171\" y=\"692.5\" fill=\"#223A50\" font-size=\"16\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">反馈内容</text>\n<text x=\"1493\" y=\"692.5\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">content</text>\n</g>\n<rect x=\"1117\" y=\"698.5\" width=\"386\" height=\"23\" rx=\"0\" fill=\"#F4F7FA\" stroke=\"none\" stroke-width=\"1\"/>\n<g data-field=\"rating\"><title>满意度　TINYINT NOT NULL</title>\n<text x=\"1171\" y=\"715.5\" fill=\"#223A50\" font-size=\"16\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">满意度</text>\n<text x=\"1493\" y=\"715.5\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">rating</text>\n</g>\n<g data-field=\"created_at\"><title>提交时间　DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP</title>\n<text x=\"1171\" y=\"738.5\" fill=\"#223A50\" font-size=\"16\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">提交时间</text>\n<text x=\"1493\" y=\"738.5\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">created_at</text>\n</g>\n</g>\n<polyline points=\"48,832 1514,832\" stroke=\"#DCE5ED\" stroke-width=\"2\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<text x=\"50\" y=\"864\" fill=\"#49647A\" font-size=\"19\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">图中仅展开这六张表之间的联系。完整模型包含用户、学生、快照、风险等级等外部实体。</text>\n</svg>\n",
    "PDM": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"4120\" height=\"2868\" viewBox=\"0 0 4120 2868\">\n<rect x=\"0\" y=\"0\" width=\"4120\" height=\"2868\" rx=\"0\" fill=\"#FFFFFF\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"100\" y=\"67\" fill=\"#162F45\" font-size=\"46\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">学业预警与帮扶平台</text>\n<text x=\"100\" y=\"120\" fill=\"#49647A\" font-size=\"30\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">物理数据模型   PDM      MySQL 8.0    InnoDB    utf8mb4      /      23 张表，122 个属性，34 个外键</text>\n<circle cx=\"2100\" cy=\"60\" r=\"10\" fill=\"#22569D\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"2125\" y=\"70\" fill=\"#22569D\" font-size=\"30\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">用户与组织</text>\n<circle cx=\"2412\" cy=\"60\" r=\"10\" fill=\"#006C65\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"2437\" y=\"70\" fill=\"#006C65\" font-size=\"30\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">指标与规则</text>\n<circle cx=\"2724\" cy=\"60\" r=\"10\" fill=\"#A04916\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"2749\" y=\"70\" fill=\"#A04916\" font-size=\"30\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">学业预警</text>\n<circle cx=\"3036\" cy=\"60\" r=\"10\" fill=\"#6042A2\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"3061\" y=\"70\" fill=\"#6042A2\" font-size=\"30\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">帮扶与审批</text>\n<circle cx=\"3348\" cy=\"60\" r=\"10\" fill=\"#3F566C\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"3373\" y=\"70\" fill=\"#3F566C\" font-size=\"30\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">消息与审计</text>\n<text x=\"2100\" y=\"120\" fill=\"#49647A\" font-size=\"26\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">P 主键　 F 外键　 U 唯一键成员　I 普通索引成员　? 可空</text>\n<polyline points=\"100,147 4020,147\" stroke=\"#DCE5ED\" stroke-width=\"2\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<g id=\"relation-fk_scan_author\" data-from=\"users\" data-to=\"scans\"><title>fk_scan_author   users → scans</title>\n<polyline points=\"2065.34,413.5 2065.34,201 395,201 395,413.5\" stroke=\"#FFFFFF\" stroke-width=\"11\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"2065.34,413.5 2065.34,201 395,201 395,413.5\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"2057.34,405.5 2073.34,405.5\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"2057.34,398.5 2073.34,398.5\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"387,413.5 395,399.5 403,413.5\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<circle cx=\"395\" cy=\"392.5\" r=\"5.5\" fill=\"#FFFFFF\" stroke=\"#526B80\" stroke-width=\"2.5\"/>\n</g>\n<g id=\"relation-fk_snapshot_author\" data-from=\"users\" data-to=\"snapshots\"><title>fk_snapshot_author   users → snapshots</title>\n<polyline points=\"1922,482.3 1841.48,482.3 1841.48,322.8 969,322.8 969,935\" stroke=\"#FFFFFF\" stroke-width=\"11\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"1922,482.3 1841.48,482.3 1841.48,322.8 969,322.8 969,935\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"1914,490.3 1914,474.3\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"1907,490.3 1907,474.3\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"961,935 969,921 977,935\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<circle cx=\"969\" cy=\"914\" r=\"5.5\" fill=\"#FFFFFF\" stroke=\"#526B80\" stroke-width=\"2.5\"/>\n</g>\n<g id=\"relation-fk_student_user\" data-from=\"users\" data-to=\"students\"><title>fk_student_user   users → students</title>\n<polyline points=\"1922,557.7 1841.48,557.7 1841.48,804.2 1606.14,804.2 1606.14,1039.5\" stroke=\"#FFFFFF\" stroke-width=\"11\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"1922,557.7 1841.48,557.7 1841.48,804.2 1606.14,804.2 1606.14,1039.5\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"1914,565.7 1914,549.7\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"1907,565.7 1907,549.7\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"1598.14,1031.5 1614.14,1031.5\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<circle cx=\"1606.14\" cy=\"1018.5\" r=\"5.5\" fill=\"#FFFFFF\" stroke=\"#526B80\" stroke-width=\"2.5\"/>\n</g>\n<g id=\"relation-fk_student_class\" data-from=\"classes\" data-to=\"students\"><title>fk_student_class   classes → students</title>\n<polyline points=\"1479.86,580.5 1479.86,1039.5\" stroke=\"#FFFFFF\" stroke-width=\"11\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"1479.86,580.5 1479.86,1039.5\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"1487.86,588.5 1471.86,588.5\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"1487.86,595.5 1471.86,595.5\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"1471.86,1039.5 1479.86,1025.5 1487.86,1039.5\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<circle cx=\"1479.86\" cy=\"1018.5\" r=\"5.5\" fill=\"#FFFFFF\" stroke=\"#526B80\" stroke-width=\"2.5\"/>\n</g>\n<g id=\"relation-fk_audit_actor\" data-from=\"users\" data-to=\"audit_logs\"><title>fk_audit_actor   users → audit_logs</title>\n<polyline points=\"2312,482.3 2496,482.3\" stroke=\"#FFFFFF\" stroke-width=\"11\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"2312,482.3 2496,482.3\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"2320,474.3 2320,490.3\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"2327,474.3 2327,490.3\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"2496,490.3 2482,482.3 2496,474.3\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<circle cx=\"2475\" cy=\"482.3\" r=\"5.5\" fill=\"#FFFFFF\" stroke=\"#526B80\" stroke-width=\"2.5\"/>\n</g>\n<g id=\"relation-fk_session_user\" data-from=\"users\" data-to=\"sessions\"><title>fk_session_user   users → sessions</title>\n<polyline points=\"2266.24,413.5 2266.24,322.8 3265,322.8 3265,447.5\" stroke=\"#FFFFFF\" stroke-width=\"11\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"2266.24,413.5 2266.24,322.8 3265,322.8 3265,447.5\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"2258.24,405.5 2274.24,405.5\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"2258.24,398.5 2274.24,398.5\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"3257,447.5 3265,433.5 3273,447.5\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<circle cx=\"3265\" cy=\"426.5\" r=\"5.5\" fill=\"#FFFFFF\" stroke=\"#526B80\" stroke-width=\"2.5\"/>\n</g>\n<g id=\"relation-fk_review_admin\" data-from=\"users\" data-to=\"reviews\"><title>fk_review_admin   users → reviews</title>\n<polyline points=\"2168.66,413.5 2168.66,201 3839,201 3839,1005\" stroke=\"#FFFFFF\" stroke-width=\"11\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"2168.66,413.5 2168.66,201 3839,201 3839,1005\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"2160.66,405.5 2176.66,405.5\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"2160.66,398.5 2176.66,398.5\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"3831,1005 3839,991 3847,1005\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<circle cx=\"3839\" cy=\"984\" r=\"5.5\" fill=\"#FFFFFF\" stroke=\"#526B80\" stroke-width=\"2.5\"/>\n</g>\n<g id=\"relation-fk_mentor_user\" data-from=\"users\" data-to=\"mentors\"><title>fk_mentor_user   users → mentors</title>\n<polyline points=\"2312,557.7 2409.74,557.7 2409.74,705.6 3265,705.6 3265,1051\" stroke=\"#FFFFFF\" stroke-width=\"11\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"2312,557.7 2409.74,557.7 2409.74,705.6 3265,705.6 3265,1051\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"2320,549.7 2320,565.7\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"2327,549.7 2327,565.7\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"3257,1043 3273,1043\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<circle cx=\"3265\" cy=\"1030\" r=\"5.5\" fill=\"#FFFFFF\" stroke=\"#526B80\" stroke-width=\"2.5\"/>\n</g>\n<g id=\"relation-fk_assign_admin\" data-from=\"users\" data-to=\"assignments\"><title>fk_assign_admin   users → assignments</title>\n<polyline points=\"2231.8,626.5 2231.8,792.6 2978,792.6 2978,1378.4 3155.94,1378.4 3155.94,1562\" stroke=\"#FFFFFF\" stroke-width=\"11\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"2231.8,626.5 2231.8,792.6 2978,792.6 2978,1378.4 3155.94,1378.4 3155.94,1562\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"2239.8,634.5 2223.8,634.5\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"2239.8,641.5 2223.8,641.5\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"3147.94,1562 3155.94,1548 3163.94,1562\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<circle cx=\"3155.94\" cy=\"1541\" r=\"5.5\" fill=\"#FFFFFF\" stroke=\"#526B80\" stroke-width=\"2.5\"/>\n</g>\n<g id=\"relation-fk_notice_user\" data-from=\"users\" data-to=\"notices\"><title>fk_notice_user   users → notices</title>\n<polyline points=\"2117,626.5 2117,888.3 2691,888.3 2691,981.5\" stroke=\"#FFFFFF\" stroke-width=\"11\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"2117,626.5 2117,888.3 2691,888.3 2691,981.5\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"2125,634.5 2109,634.5\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"2125,641.5 2109,641.5\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"2683,981.5 2691,967.5 2699,981.5\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<circle cx=\"2691\" cy=\"960.5\" r=\"5.5\" fill=\"#FFFFFF\" stroke=\"#526B80\" stroke-width=\"2.5\"/>\n</g>\n<g id=\"relation-fk_event_actor\" data-from=\"users\" data-to=\"alert_events\"><title>fk_event_actor   users → alert_events</title>\n<polyline points=\"2002.2,626.5 2002.2,1005\" stroke=\"#FFFFFF\" stroke-width=\"11\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"2002.2,626.5 2002.2,1005\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"2010.2,634.5 1994.2,634.5\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"2010.2,641.5 1994.2,641.5\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"1994.2,1005 2002.2,991 2010.2,1005\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<circle cx=\"2002.2\" cy=\"984\" r=\"5.5\" fill=\"#FFFFFF\" stroke=\"#526B80\" stroke-width=\"2.5\"/>\n</g>\n<g id=\"relation-fk_scan_term\" data-from=\"terms\" data-to=\"scans\"><title>fk_scan_term   terms → scans</title>\n<polyline points=\"395,1016.5 395,626.5\" stroke=\"#FFFFFF\" stroke-width=\"11\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"395,1016.5 395,626.5\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"387,1008.5 403,1008.5\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"387,1001.5 403,1001.5\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"403,626.5 395,640.5 387,626.5\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<circle cx=\"395\" cy=\"647.5\" r=\"5.5\" fill=\"#FFFFFF\" stroke=\"#526B80\" stroke-width=\"2.5\"/>\n</g>\n<g id=\"relation-fk_hit_scan\" data-from=\"scans\" data-to=\"alert_matches\"><title>fk_hit_scan   scans → alert_matches</title>\n<polyline points=\"200,520 79.3,520 79.3,1680 200,1680\" stroke=\"#FFFFFF\" stroke-width=\"11\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"200,520 79.3,520 79.3,1680 200,1680\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"192,528 192,512\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"185,528 185,512\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"200,1688 186,1680 200,1672\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<circle cx=\"179\" cy=\"1680\" r=\"5.5\" fill=\"#FFFFFF\" stroke=\"#526B80\" stroke-width=\"2.5\"/>\n</g>\n<g id=\"relation-fk_snapshot_term\" data-from=\"terms\" data-to=\"snapshots\"><title>fk_snapshot_term   terms → snapshots</title>\n<polyline points=\"590,1100 774,1100\" stroke=\"#FFFFFF\" stroke-width=\"11\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"590,1100 774,1100\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"598,1092 598,1108\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"605,1092 605,1108\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"774,1108 760,1100 774,1092\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<circle cx=\"753\" cy=\"1100\" r=\"5.5\" fill=\"#FFFFFF\" stroke=\"#526B80\" stroke-width=\"2.5\"/>\n</g>\n<g id=\"relation-fk_alert_term\" data-from=\"terms\" data-to=\"alerts\"><title>fk_alert_term   terms → alerts</title>\n<polyline points=\"395,1183.5 395,1471.2 1410.98,1471.2 1410.98,1515\" stroke=\"#FFFFFF\" stroke-width=\"11\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"395,1183.5 395,1471.2 1410.98,1471.2 1410.98,1515\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"403,1191.5 387,1191.5\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"403,1198.5 387,1198.5\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"1402.98,1515 1410.98,1501 1418.98,1515\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<circle cx=\"1410.98\" cy=\"1494\" r=\"5.5\" fill=\"#FFFFFF\" stroke=\"#526B80\" stroke-width=\"2.5\"/>\n</g>\n<g id=\"relation-fk_alert_snapshot\" data-from=\"snapshots\" data-to=\"alerts\"><title>fk_alert_snapshot   snapshots → alerts</title>\n<polyline points=\"1043.62,1265 1043.62,1349.4 1502.82,1349.4 1502.82,1515\" stroke=\"#FFFFFF\" stroke-width=\"11\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"1043.62,1265 1043.62,1349.4 1502.82,1349.4 1502.82,1515\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"1051.62,1273 1035.62,1273\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"1051.62,1280 1035.62,1280\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"1494.82,1507 1510.82,1507\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<circle cx=\"1502.82\" cy=\"1494\" r=\"5.5\" fill=\"#FFFFFF\" stroke=\"#526B80\" stroke-width=\"2.5\"/>\n</g>\n<g id=\"relation-fk_hit_snapshot\" data-from=\"snapshots\" data-to=\"alert_matches\"><title>fk_hit_snapshot   snapshots → alert_matches</title>\n<polyline points=\"894.38,1265 894.38,1639.4 590,1639.4\" stroke=\"#FFFFFF\" stroke-width=\"11\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"894.38,1265 894.38,1639.4 590,1639.4\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"902.38,1273 886.38,1273\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"902.38,1280 886.38,1280\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"590,1631.4 604,1639.4 590,1647.4\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<circle cx=\"611\" cy=\"1639.4\" r=\"5.5\" fill=\"#FFFFFF\" stroke=\"#526B80\" stroke-width=\"2.5\"/>\n</g>\n<g id=\"relation-fk_snapshot_student\" data-from=\"students\" data-to=\"snapshots\"><title>fk_snapshot_student   students → snapshots</title>\n<polyline points=\"1348,1100 1164,1100\" stroke=\"#FFFFFF\" stroke-width=\"11\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"1348,1100 1164,1100\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"1340,1108 1340,1092\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"1333,1108 1333,1092\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"1164,1092 1178,1100 1164,1108\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<circle cx=\"1185\" cy=\"1100\" r=\"5.5\" fill=\"#FFFFFF\" stroke=\"#526B80\" stroke-width=\"2.5\"/>\n</g>\n<g id=\"relation-fk_alert_student\" data-from=\"students\" data-to=\"alerts\"><title>fk_alert_student   students → alerts</title>\n<polyline points=\"1594.66,1160.5 1594.66,1515\" stroke=\"#FFFFFF\" stroke-width=\"11\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"1594.66,1160.5 1594.66,1515\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"1602.66,1168.5 1586.66,1168.5\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"1602.66,1175.5 1586.66,1175.5\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"1586.66,1515 1594.66,1501 1602.66,1515\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<circle cx=\"1594.66\" cy=\"1494\" r=\"5.5\" fill=\"#FFFFFF\" stroke=\"#526B80\" stroke-width=\"2.5\"/>\n</g>\n<g id=\"relation-fk_event_alert\" data-from=\"alerts\" data-to=\"alert_events\"><title>fk_event_alert   alerts → alert_events</title>\n<polyline points=\"1686.5,1515 1686.5,1349.4 2002.2,1349.4 2002.2,1195\" stroke=\"#FFFFFF\" stroke-width=\"11\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"1686.5,1515 1686.5,1349.4 2002.2,1349.4 2002.2,1195\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"1678.5,1507 1694.5,1507\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"1678.5,1500 1694.5,1500\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"2010.2,1195 2002.2,1209 1994.2,1195\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<circle cx=\"2002.2\" cy=\"1216\" r=\"5.5\" fill=\"#FFFFFF\" stroke=\"#526B80\" stroke-width=\"2.5\"/>\n</g>\n<g id=\"relation-fk_notice_alert\" data-from=\"alerts\" data-to=\"notices\"><title>fk_notice_alert   alerts → notices</title>\n<polyline points=\"1738,1639.4 2691,1639.4 2691,1218.5\" stroke=\"#FFFFFF\" stroke-width=\"11\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"1738,1639.4 2691,1639.4 2691,1218.5\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"1746,1631.4 1746,1647.4\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"1753,1631.4 1753,1647.4\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"2699,1218.5 2691,1232.5 2683,1218.5\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<circle cx=\"2691\" cy=\"1239.5\" r=\"5.5\" fill=\"#FFFFFF\" stroke=\"#526B80\" stroke-width=\"2.5\"/>\n</g>\n<g id=\"relation-fk_assign_alert\" data-from=\"alerts\" data-to=\"assignments\"><title>fk_assign_alert   alerts → assignments</title>\n<polyline points=\"1738,1720.6 3070,1720.6\" stroke=\"#FFFFFF\" stroke-width=\"11\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"1738,1720.6 3070,1720.6\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"1746,1712.6 1746,1728.6\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"1753,1712.6 1753,1728.6\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"3062,1728.6 3062,1712.6\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<circle cx=\"3049\" cy=\"1720.6\" r=\"5.5\" fill=\"#FFFFFF\" stroke=\"#526B80\" stroke-width=\"2.5\"/>\n</g>\n<g id=\"relation-fk_hit_alert\" data-from=\"alerts\" data-to=\"alert_matches\"><title>fk_hit_alert   alerts → alert_matches</title>\n<polyline points=\"1348,1720.6 590,1720.6\" stroke=\"#FFFFFF\" stroke-width=\"11\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"1348,1720.6 590,1720.6\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"1340,1728.6 1340,1712.6\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"1333,1728.6 1333,1712.6\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"590,1712.6 604,1720.6 590,1728.6\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<circle cx=\"611\" cy=\"1720.6\" r=\"5.5\" fill=\"#FFFFFF\" stroke=\"#526B80\" stroke-width=\"2.5\"/>\n</g>\n<g id=\"relation-fk_alert_level\" data-from=\"levels\" data-to=\"alerts\"><title>fk_alert_level   levels → alerts</title>\n<polyline points=\"1164,2190.4 1543,2190.4 1543,1845\" stroke=\"#FFFFFF\" stroke-width=\"11\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"1164,2190.4 1543,2190.4 1543,1845\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"1172,2182.4 1172,2198.4\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"1179,2182.4 1179,2198.4\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"1551,1845 1543,1859 1535,1845\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<circle cx=\"1543\" cy=\"1866\" r=\"5.5\" fill=\"#FFFFFF\" stroke=\"#526B80\" stroke-width=\"2.5\"/>\n</g>\n<g id=\"relation-fk_rule_level\" data-from=\"levels\" data-to=\"rules\"><title>fk_rule_level   levels → rules</title>\n<polyline points=\"774,2190.4 590,2190.4\" stroke=\"#FFFFFF\" stroke-width=\"11\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"774,2190.4 590,2190.4\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"766,2198.4 766,2182.4\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"759,2198.4 759,2182.4\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"590,2182.4 604,2190.4 590,2198.4\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<circle cx=\"611\" cy=\"2190.4\" r=\"5.5\" fill=\"#FFFFFF\" stroke=\"#526B80\" stroke-width=\"2.5\"/>\n</g>\n<g id=\"relation-fk_condition_rule\" data-from=\"rules\" data-to=\"rule_conditions\"><title>fk_condition_rule   rules → rule_conditions</title>\n<polyline points=\"395,2285.4 395,2573.2 774,2573.2\" stroke=\"#FFFFFF\" stroke-width=\"11\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"395,2285.4 395,2573.2 774,2573.2\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"403,2293.4 387,2293.4\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"403,2300.4 387,2300.4\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"774,2581.2 760,2573.2 774,2565.2\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<circle cx=\"753\" cy=\"2573.2\" r=\"5.5\" fill=\"#FFFFFF\" stroke=\"#526B80\" stroke-width=\"2.5\"/>\n</g>\n<g id=\"relation-fk_condition_metric\" data-from=\"indicators\" data-to=\"rule_conditions\"><title>fk_condition_metric   indicators → rule_conditions</title>\n<polyline points=\"1348,2573.2 1164,2573.2\" stroke=\"#FFFFFF\" stroke-width=\"11\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"1348,2573.2 1164,2573.2\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"1340,2581.2 1340,2565.2\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"1333,2581.2 1333,2565.2\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"1164,2565.2 1178,2573.2 1164,2581.2\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<circle cx=\"1185\" cy=\"2573.2\" r=\"5.5\" fill=\"#FFFFFF\" stroke=\"#526B80\" stroke-width=\"2.5\"/>\n</g>\n<g id=\"relation-fk_hit_rule\" data-from=\"rules\" data-to=\"alert_matches\"><title>fk_hit_rule   rules → alert_matches</title>\n<polyline points=\"395,2095.4 395,1787\" stroke=\"#FFFFFF\" stroke-width=\"11\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"395,2095.4 395,1787\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"387,2087.4 403,2087.4\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"387,2080.4 403,2080.4\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"403,1787 395,1801 387,1787\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<circle cx=\"395\" cy=\"1808\" r=\"5.5\" fill=\"#FFFFFF\" stroke=\"#526B80\" stroke-width=\"2.5\"/>\n</g>\n<g id=\"relation-fk_assign_mentor\" data-from=\"mentors\" data-to=\"assignments\"><title>fk_assign_mentor   mentors → assignments</title>\n<polyline points=\"3265,1149 3265,1562\" stroke=\"#FFFFFF\" stroke-width=\"11\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"3265,1149 3265,1562\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"3273,1157 3257,1157\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"3273,1164 3257,1164\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"3257,1562 3265,1548 3273,1562\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<circle cx=\"3265\" cy=\"1541\" r=\"5.5\" fill=\"#FFFFFF\" stroke=\"#526B80\" stroke-width=\"2.5\"/>\n</g>\n<g id=\"relation-fk_eval_assignment\" data-from=\"assignments\" data-to=\"evaluations\"><title>fk_eval_assignment   assignments → evaluations</title>\n<polyline points=\"3460,1680 3644,1680\" stroke=\"#FFFFFF\" stroke-width=\"11\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"3460,1680 3644,1680\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"3468,1672 3468,1688\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"3475,1672 3475,1688\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"3644,1688 3630,1680 3644,1672\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<circle cx=\"3623\" cy=\"1680\" r=\"5.5\" fill=\"#FFFFFF\" stroke=\"#526B80\" stroke-width=\"2.5\"/>\n</g>\n<g id=\"relation-fk_review_eval\" data-from=\"evaluations\" data-to=\"reviews\"><title>fk_review_eval   evaluations → reviews</title>\n<polyline points=\"3839,1596.5 3839,1195\" stroke=\"#FFFFFF\" stroke-width=\"11\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"3839,1596.5 3839,1195\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"3831,1588.5 3847,1588.5\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"3831,1581.5 3847,1581.5\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"3847,1203 3831,1203\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<circle cx=\"3839\" cy=\"1216\" r=\"5.5\" fill=\"#FFFFFF\" stroke=\"#526B80\" stroke-width=\"2.5\"/>\n</g>\n<g id=\"relation-fk_assign_measure\" data-from=\"measures\" data-to=\"assignments\"><title>fk_assign_measure   measures → assignments</title>\n<polyline points=\"2691,2321.2 2691,1999 3150.2,1999 3150.2,1798\" stroke=\"#FFFFFF\" stroke-width=\"11\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"2691,2321.2 2691,1999 3150.2,1999 3150.2,1798\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"2683,2313.2 2699,2313.2\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"2683,2306.2 2699,2306.2\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"3158.2,1798 3150.2,1812 3142.2,1798\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<circle cx=\"3150.2\" cy=\"1819\" r=\"5.5\" fill=\"#FFFFFF\" stroke=\"#526B80\" stroke-width=\"2.5\"/>\n</g>\n<g id=\"relation-fk_record_assignment\" data-from=\"assignments\" data-to=\"records\"><title>fk_record_assignment   assignments → records</title>\n<polyline points=\"3265,1798 3265,2286.7\" stroke=\"#FFFFFF\" stroke-width=\"11\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"3265,1798 3265,2286.7\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"3273,1806 3257,1806\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"3273,1813 3257,1813\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"3257,2286.7 3265,2272.7 3273,2286.7\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<circle cx=\"3265\" cy=\"2265.7\" r=\"5.5\" fill=\"#FFFFFF\" stroke=\"#526B80\" stroke-width=\"2.5\"/>\n</g>\n<g id=\"relation-fk_feedback_assignment\" data-from=\"assignments\" data-to=\"feedback\"><title>fk_feedback_assignment   assignments → feedback</title>\n<polyline points=\"3379.8,1798 3379.8,1999 3839,1999 3839,2286.7\" stroke=\"#FFFFFF\" stroke-width=\"11\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"3379.8,1798 3379.8,1999 3839,1999 3839,2286.7\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"3387.8,1806 3371.8,1806\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"3387.8,1813 3371.8,1813\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"3831,2286.7 3839,2272.7 3847,2286.7\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<circle cx=\"3839\" cy=\"2265.7\" r=\"5.5\" fill=\"#FFFFFF\" stroke=\"#526B80\" stroke-width=\"2.5\"/>\n</g>\n<rect x=\"1205.17\" y=\"186\" width=\"50\" height=\"30\" rx=\"0\" fill=\"#FFFFFF\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"1230.17\" y=\"208\" fill=\"#49647A\" font-size=\"19\" font-weight=\"700\" text-anchor=\"middle\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">发起</text>\n<rect x=\"1380.24\" y=\"307.8\" width=\"50\" height=\"30\" rx=\"0\" fill=\"#FFFFFF\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"1405.24\" y=\"329.8\" fill=\"#49647A\" font-size=\"19\" font-weight=\"700\" text-anchor=\"middle\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">录入</text>\n<rect x=\"1698.81\" y=\"789.2\" width=\"50\" height=\"30\" rx=\"0\" fill=\"#FFFFFF\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"1723.81\" y=\"811.2\" fill=\"#49647A\" font-size=\"19\" font-weight=\"700\" text-anchor=\"middle\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">对应</text>\n<rect x=\"1454.86\" y=\"795\" width=\"50\" height=\"30\" rx=\"0\" fill=\"#FFFFFF\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"1479.86\" y=\"817\" fill=\"#49647A\" font-size=\"19\" font-weight=\"700\" text-anchor=\"middle\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">包含</text>\n<rect x=\"2379\" y=\"467.3\" width=\"50\" height=\"30\" rx=\"0\" fill=\"#FFFFFF\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"2404\" y=\"489.3\" fill=\"#49647A\" font-size=\"19\" font-weight=\"700\" text-anchor=\"middle\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">记录</text>\n<rect x=\"2740.62\" y=\"307.8\" width=\"50\" height=\"30\" rx=\"0\" fill=\"#FFFFFF\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"2765.62\" y=\"329.8\" fill=\"#49647A\" font-size=\"19\" font-weight=\"700\" text-anchor=\"middle\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">建立</text>\n<rect x=\"2978.83\" y=\"186\" width=\"50\" height=\"30\" rx=\"0\" fill=\"#FFFFFF\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"3003.83\" y=\"208\" fill=\"#49647A\" font-size=\"19\" font-weight=\"700\" text-anchor=\"middle\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">审批</text>\n<rect x=\"2812.37\" y=\"690.6\" width=\"50\" height=\"30\" rx=\"0\" fill=\"#FFFFFF\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"2837.37\" y=\"712.6\" fill=\"#49647A\" font-size=\"19\" font-weight=\"700\" text-anchor=\"middle\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">对应</text>\n<rect x=\"2579.9\" y=\"777.6\" width=\"50\" height=\"30\" rx=\"0\" fill=\"#FFFFFF\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"2604.9\" y=\"799.6\" fill=\"#49647A\" font-size=\"19\" font-weight=\"700\" text-anchor=\"middle\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">派发</text>\n<rect x=\"2379\" y=\"873.3\" width=\"50\" height=\"30\" rx=\"0\" fill=\"#FFFFFF\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"2404\" y=\"895.3\" fill=\"#49647A\" font-size=\"19\" font-weight=\"700\" text-anchor=\"middle\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">接收</text>\n<rect x=\"1977.2\" y=\"800.75\" width=\"50\" height=\"30\" rx=\"0\" fill=\"#FFFFFF\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"2002.2\" y=\"822.75\" fill=\"#49647A\" font-size=\"19\" font-weight=\"700\" text-anchor=\"middle\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">操作</text>\n<rect x=\"370\" y=\"806.5\" width=\"50\" height=\"30\" rx=\"0\" fill=\"#FFFFFF\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"395\" y=\"828.5\" fill=\"#49647A\" font-size=\"19\" font-weight=\"700\" text-anchor=\"middle\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">包含</text>\n<rect x=\"54.3\" y=\"1085\" width=\"50\" height=\"30\" rx=\"0\" fill=\"#FFFFFF\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"79.3\" y=\"1107\" fill=\"#49647A\" font-size=\"19\" font-weight=\"700\" text-anchor=\"middle\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">产生</text>\n<rect x=\"657\" y=\"1085\" width=\"50\" height=\"30\" rx=\"0\" fill=\"#FFFFFF\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"682\" y=\"1107\" fill=\"#49647A\" font-size=\"19\" font-weight=\"700\" text-anchor=\"middle\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">归档</text>\n<rect x=\"624\" y=\"1456.2\" width=\"50\" height=\"30\" rx=\"0\" fill=\"#FFFFFF\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"649\" y=\"1478.2\" fill=\"#49647A\" font-size=\"19\" font-weight=\"700\" text-anchor=\"middle\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">涵盖</text>\n<rect x=\"1248.22\" y=\"1334.4\" width=\"50\" height=\"30\" rx=\"0\" fill=\"#FFFFFF\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"1273.22\" y=\"1356.4\" fill=\"#49647A\" font-size=\"19\" font-weight=\"700\" text-anchor=\"middle\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">定级</text>\n<rect x=\"717.19\" y=\"1624.4\" width=\"50\" height=\"30\" rx=\"0\" fill=\"#FFFFFF\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"742.19\" y=\"1646.4\" fill=\"#49647A\" font-size=\"19\" font-weight=\"700\" text-anchor=\"middle\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">取证</text>\n<rect x=\"1231\" y=\"1085\" width=\"50\" height=\"30\" rx=\"0\" fill=\"#FFFFFF\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"1256\" y=\"1107\" fill=\"#49647A\" font-size=\"19\" font-weight=\"700\" text-anchor=\"middle\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">具有</text>\n<rect x=\"1569.66\" y=\"1322.75\" width=\"50\" height=\"30\" rx=\"0\" fill=\"#FFFFFF\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"1594.66\" y=\"1344.75\" fill=\"#49647A\" font-size=\"19\" font-weight=\"700\" text-anchor=\"middle\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">关联</text>\n<rect x=\"1819.35\" y=\"1334.4\" width=\"50\" height=\"30\" rx=\"0\" fill=\"#FFFFFF\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"1844.35\" y=\"1356.4\" fill=\"#49647A\" font-size=\"19\" font-weight=\"700\" text-anchor=\"middle\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">记载</text>\n<rect x=\"2189.5\" y=\"1624.4\" width=\"50\" height=\"30\" rx=\"0\" fill=\"#FFFFFF\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"2214.5\" y=\"1646.4\" fill=\"#49647A\" font-size=\"19\" font-weight=\"700\" text-anchor=\"middle\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">触发</text>\n<rect x=\"2379\" y=\"1705.6\" width=\"50\" height=\"30\" rx=\"0\" fill=\"#FFFFFF\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"2404\" y=\"1727.6\" fill=\"#49647A\" font-size=\"19\" font-weight=\"700\" text-anchor=\"middle\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">安排</text>\n<rect x=\"944\" y=\"1705.6\" width=\"50\" height=\"30\" rx=\"0\" fill=\"#FFFFFF\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"969\" y=\"1727.6\" fill=\"#49647A\" font-size=\"19\" font-weight=\"700\" text-anchor=\"middle\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">追溯</text>\n<rect x=\"1328.5\" y=\"2175.4\" width=\"50\" height=\"30\" rx=\"0\" fill=\"#FFFFFF\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"1353.5\" y=\"2197.4\" fill=\"#49647A\" font-size=\"19\" font-weight=\"700\" text-anchor=\"middle\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">标识</text>\n<rect x=\"657\" y=\"2175.4\" width=\"50\" height=\"30\" rx=\"0\" fill=\"#FFFFFF\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"682\" y=\"2197.4\" fill=\"#49647A\" font-size=\"19\" font-weight=\"700\" text-anchor=\"middle\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">定义</text>\n<rect x=\"559.5\" y=\"2558.2\" width=\"50\" height=\"30\" rx=\"0\" fill=\"#FFFFFF\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"584.5\" y=\"2580.2\" fill=\"#49647A\" font-size=\"19\" font-weight=\"700\" text-anchor=\"middle\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">包含</text>\n<rect x=\"1231\" y=\"2558.2\" width=\"50\" height=\"30\" rx=\"0\" fill=\"#FFFFFF\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"1256\" y=\"2580.2\" fill=\"#49647A\" font-size=\"19\" font-weight=\"700\" text-anchor=\"middle\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">限定</text>\n<rect x=\"370\" y=\"1926.2\" width=\"50\" height=\"30\" rx=\"0\" fill=\"#FFFFFF\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"395\" y=\"1948.2\" fill=\"#49647A\" font-size=\"19\" font-weight=\"700\" text-anchor=\"middle\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">命中</text>\n<rect x=\"3240\" y=\"1340.5\" width=\"50\" height=\"30\" rx=\"0\" fill=\"#FFFFFF\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"3265\" y=\"1362.5\" fill=\"#49647A\" font-size=\"19\" font-weight=\"700\" text-anchor=\"middle\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">承接</text>\n<rect x=\"3527\" y=\"1665\" width=\"50\" height=\"30\" rx=\"0\" fill=\"#FFFFFF\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"3552\" y=\"1687\" fill=\"#49647A\" font-size=\"19\" font-weight=\"700\" text-anchor=\"middle\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">评估</text>\n<rect x=\"3814\" y=\"1380.75\" width=\"50\" height=\"30\" rx=\"0\" fill=\"#FFFFFF\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"3839\" y=\"1402.75\" fill=\"#49647A\" font-size=\"19\" font-weight=\"700\" text-anchor=\"middle\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">送审</text>\n<rect x=\"2895.6\" y=\"1984\" width=\"50\" height=\"30\" rx=\"0\" fill=\"#FFFFFF\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"2920.6\" y=\"2006\" fill=\"#49647A\" font-size=\"19\" font-weight=\"700\" text-anchor=\"middle\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">用于</text>\n<rect x=\"3240\" y=\"2027.35\" width=\"50\" height=\"30\" rx=\"0\" fill=\"#FFFFFF\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"3265\" y=\"2049.35\" fill=\"#49647A\" font-size=\"19\" font-weight=\"700\" text-anchor=\"middle\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">跟踪</text>\n<rect x=\"3584.4\" y=\"1984\" width=\"50\" height=\"30\" rx=\"0\" fill=\"#FFFFFF\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"3609.4\" y=\"2006\" fill=\"#49647A\" font-size=\"19\" font-weight=\"700\" text-anchor=\"middle\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">反馈</text>\n<g id=\"entity-scans\" data-key=\"scans\"><title>扫描批次  记录每次批量判定的发起人、学期、扫描人数、新增数和升级数。</title>\n<rect x=\"200\" y=\"413.5\" width=\"390\" height=\"213\" rx=\"8\" fill=\"#FFFFFF\" stroke=\"#D49C65\" stroke-width=\"2\"/>\n<rect x=\"200\" y=\"413.5\" width=\"390\" height=\"42\" rx=\"8\" fill=\"#A04916\" stroke=\"none\" stroke-width=\"1\"/>\n<rect x=\"200\" y=\"433.5\" width=\"390\" height=\"22\" rx=\"0\" fill=\"#A04916\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"213\" y=\"441.5\" fill=\"#FFFFFF\" font-size=\"20\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">扫描批次</text>\n<text x=\"577\" y=\"441.5\" fill=\"#FFFFFF\" font-size=\"19\" font-weight=\"700\" text-anchor=\"end\" font-family=\"Consolas,monospace\">scans</text>\n<g data-field=\"id\"><title>批次号　INT AUTO_INCREMENT PRIMARY KEY</title>\n<text x=\"213\" y=\"476.5\" fill=\"#A04916\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">P</text>\n<text x=\"256\" y=\"476.5\" fill=\"#223A50\" font-size=\"17\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Consolas,monospace\">id</text>\n<text x=\"578\" y=\"476.5\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">INT</text>\n</g>\n<rect x=\"202\" y=\"482.5\" width=\"386\" height=\"23\" rx=\"0\" fill=\"#F4F7FA\" stroke=\"none\" stroke-width=\"1\"/>\n<g data-field=\"term_id\"><title>学期号　INT NOT NULL</title>\n<text x=\"213\" y=\"499.5\" fill=\"#A04916\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">F</text>\n<text x=\"256\" y=\"499.5\" fill=\"#223A50\" font-size=\"17\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Consolas,monospace\">term_id</text>\n<text x=\"578\" y=\"499.5\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">INT</text>\n</g>\n<g data-field=\"created_by\"><title>发起人　INT NOT NULL</title>\n<text x=\"213\" y=\"522.5\" fill=\"#A04916\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">F</text>\n<text x=\"256\" y=\"522.5\" fill=\"#223A50\" font-size=\"17\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Consolas,monospace\">created_by</text>\n<text x=\"578\" y=\"522.5\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">INT</text>\n</g>\n<rect x=\"202\" y=\"528.5\" width=\"386\" height=\"23\" rx=\"0\" fill=\"#F4F7FA\" stroke=\"none\" stroke-width=\"1\"/>\n<g data-field=\"total\"><title>扫描人数　INT NOT NULL DEFAULT 0</title>\n<text x=\"256\" y=\"545.5\" fill=\"#223A50\" font-size=\"17\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Consolas,monospace\">total</text>\n<text x=\"578\" y=\"545.5\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">INT</text>\n</g>\n<g data-field=\"created\"><title>新增数　INT NOT NULL DEFAULT 0</title>\n<text x=\"256\" y=\"568.5\" fill=\"#223A50\" font-size=\"17\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Consolas,monospace\">created</text>\n<text x=\"578\" y=\"568.5\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">INT</text>\n</g>\n<rect x=\"202\" y=\"574.5\" width=\"386\" height=\"23\" rx=\"0\" fill=\"#F4F7FA\" stroke=\"none\" stroke-width=\"1\"/>\n<g data-field=\"upgraded\"><title>升级数　INT NOT NULL DEFAULT 0</title>\n<text x=\"256\" y=\"591.5\" fill=\"#223A50\" font-size=\"17\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Consolas,monospace\">upgraded</text>\n<text x=\"578\" y=\"591.5\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">INT</text>\n</g>\n<g data-field=\"created_at\"><title>执行时间　DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP</title>\n<text x=\"256\" y=\"614.5\" fill=\"#223A50\" font-size=\"17\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Consolas,monospace\">created_at</text>\n<text x=\"578\" y=\"614.5\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">DATETIME</text>\n</g>\n</g>\n<g id=\"entity-classes\" data-key=\"classes\"><title>行政班  行政班是学生分组和统计的基础。</title>\n<rect x=\"1348\" y=\"459.5\" width=\"390\" height=\"121\" rx=\"8\" fill=\"#FFFFFF\" stroke=\"#83ACD9\" stroke-width=\"2\"/>\n<rect x=\"1348\" y=\"459.5\" width=\"390\" height=\"42\" rx=\"8\" fill=\"#22569D\" stroke=\"none\" stroke-width=\"1\"/>\n<rect x=\"1348\" y=\"479.5\" width=\"390\" height=\"22\" rx=\"0\" fill=\"#22569D\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"1361\" y=\"487.5\" fill=\"#FFFFFF\" font-size=\"20\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">行政班</text>\n<text x=\"1725\" y=\"487.5\" fill=\"#FFFFFF\" font-size=\"19\" font-weight=\"700\" text-anchor=\"end\" font-family=\"Consolas,monospace\">classes</text>\n<g data-field=\"id\"><title>班级号　INT AUTO_INCREMENT PRIMARY KEY</title>\n<text x=\"1361\" y=\"522.5\" fill=\"#22569D\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">P</text>\n<text x=\"1404\" y=\"522.5\" fill=\"#223A50\" font-size=\"17\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Consolas,monospace\">id</text>\n<text x=\"1726\" y=\"522.5\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">INT</text>\n</g>\n<rect x=\"1350\" y=\"528.5\" width=\"386\" height=\"23\" rx=\"0\" fill=\"#F4F7FA\" stroke=\"none\" stroke-width=\"1\"/>\n<g data-field=\"name\"><title>班级名称　VARCHAR(60) NOT NULL UNIQUE</title>\n<text x=\"1361\" y=\"545.5\" fill=\"#22569D\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">U</text>\n<text x=\"1404\" y=\"545.5\" fill=\"#223A50\" font-size=\"17\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Consolas,monospace\">name</text>\n<text x=\"1726\" y=\"545.5\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">VARCHAR(60)</text>\n</g>\n<g data-field=\"entry_year\"><title>入学年　SMALLINT NOT NULL</title>\n<text x=\"1404\" y=\"568.5\" fill=\"#223A50\" font-size=\"17\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Consolas,monospace\">entry_year</text>\n<text x=\"1726\" y=\"568.5\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">SMALLINT</text>\n</g>\n</g>\n<g id=\"entity-users\" data-key=\"users\"><title>用户  管理员、学生和帮扶人共用登录身份。角色与启用标记控制权限。</title>\n<rect x=\"1922\" y=\"413.5\" width=\"390\" height=\"213\" rx=\"8\" fill=\"#FFFFFF\" stroke=\"#83ACD9\" stroke-width=\"2\"/>\n<rect x=\"1922\" y=\"413.5\" width=\"390\" height=\"42\" rx=\"8\" fill=\"#22569D\" stroke=\"none\" stroke-width=\"1\"/>\n<rect x=\"1922\" y=\"433.5\" width=\"390\" height=\"22\" rx=\"0\" fill=\"#22569D\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"1935\" y=\"441.5\" fill=\"#FFFFFF\" font-size=\"20\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">用户</text>\n<text x=\"2299\" y=\"441.5\" fill=\"#FFFFFF\" font-size=\"19\" font-weight=\"700\" text-anchor=\"end\" font-family=\"Consolas,monospace\">users</text>\n<g data-field=\"id\"><title>用户号　INT AUTO_INCREMENT PRIMARY KEY</title>\n<text x=\"1935\" y=\"476.5\" fill=\"#22569D\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">P</text>\n<text x=\"1978\" y=\"476.5\" fill=\"#223A50\" font-size=\"17\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Consolas,monospace\">id</text>\n<text x=\"2300\" y=\"476.5\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">INT</text>\n</g>\n<rect x=\"1924\" y=\"482.5\" width=\"386\" height=\"23\" rx=\"0\" fill=\"#F4F7FA\" stroke=\"none\" stroke-width=\"1\"/>\n<g data-field=\"username\"><title>登录名　VARCHAR(40) NOT NULL UNIQUE</title>\n<text x=\"1935\" y=\"499.5\" fill=\"#22569D\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">U</text>\n<text x=\"1978\" y=\"499.5\" fill=\"#223A50\" font-size=\"17\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Consolas,monospace\">username</text>\n<text x=\"2300\" y=\"499.5\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">VARCHAR(40)</text>\n</g>\n<g data-field=\"password_hash\"><title>加盐密码哈希　VARCHAR(180) NOT NULL</title>\n<text x=\"1978\" y=\"522.5\" fill=\"#223A50\" font-size=\"17\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Consolas,monospace\">password_hash</text>\n<text x=\"2300\" y=\"522.5\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">VARCHAR(180)</text>\n</g>\n<rect x=\"1924\" y=\"528.5\" width=\"386\" height=\"23\" rx=\"0\" fill=\"#F4F7FA\" stroke=\"none\" stroke-width=\"1\"/>\n<g data-field=\"name\"><title>姓名　VARCHAR(40) NOT NULL</title>\n<text x=\"1978\" y=\"545.5\" fill=\"#223A50\" font-size=\"17\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Consolas,monospace\">name</text>\n<text x=\"2300\" y=\"545.5\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">VARCHAR(40)</text>\n</g>\n<g data-field=\"role\"><title>角色　ENUM(&#x27;admin&#x27;,&#x27;mentor&#x27;,&#x27;student&#x27;) NOT NULL</title>\n<text x=\"1978\" y=\"568.5\" fill=\"#223A50\" font-size=\"17\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Consolas,monospace\">role</text>\n<text x=\"2300\" y=\"568.5\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">ENUM</text>\n</g>\n<rect x=\"1924\" y=\"574.5\" width=\"386\" height=\"23\" rx=\"0\" fill=\"#F4F7FA\" stroke=\"none\" stroke-width=\"1\"/>\n<g data-field=\"enabled\"><title>是否启用　BOOLEAN NOT NULL DEFAULT TRUE</title>\n<text x=\"1978\" y=\"591.5\" fill=\"#223A50\" font-size=\"17\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Consolas,monospace\">enabled</text>\n<text x=\"2300\" y=\"591.5\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">BOOLEAN</text>\n</g>\n<g data-field=\"created_at\"><title>创建时间　DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP</title>\n<text x=\"1978\" y=\"614.5\" fill=\"#223A50\" font-size=\"17\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Consolas,monospace\">created_at</text>\n<text x=\"2300\" y=\"614.5\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">DATETIME</text>\n</g>\n</g>\n<g id=\"entity-audit_logs\" data-key=\"audit_logs\"><title>操作审计  保留跨业务操作的执行人、发生时间和变更摘要。</title>\n<rect x=\"2496\" y=\"436.5\" width=\"390\" height=\"167\" rx=\"8\" fill=\"#FFFFFF\" stroke=\"#9AAEBF\" stroke-width=\"2\"/>\n<rect x=\"2496\" y=\"436.5\" width=\"390\" height=\"42\" rx=\"8\" fill=\"#3F566C\" stroke=\"none\" stroke-width=\"1\"/>\n<rect x=\"2496\" y=\"456.5\" width=\"390\" height=\"22\" rx=\"0\" fill=\"#3F566C\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"2509\" y=\"464.5\" fill=\"#FFFFFF\" font-size=\"20\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">操作审计</text>\n<text x=\"2873\" y=\"464.5\" fill=\"#FFFFFF\" font-size=\"19\" font-weight=\"700\" text-anchor=\"end\" font-family=\"Consolas,monospace\">audit_logs</text>\n<g data-field=\"id\"><title>日志号　INT AUTO_INCREMENT PRIMARY KEY</title>\n<text x=\"2509\" y=\"499.5\" fill=\"#3F566C\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">P</text>\n<text x=\"2552\" y=\"499.5\" fill=\"#223A50\" font-size=\"17\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Consolas,monospace\">id</text>\n<text x=\"2874\" y=\"499.5\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">INT</text>\n</g>\n<rect x=\"2498\" y=\"505.5\" width=\"386\" height=\"23\" rx=\"0\" fill=\"#F4F7FA\" stroke=\"none\" stroke-width=\"1\"/>\n<g data-field=\"actor_id\"><title>操作人　INT NOT NULL</title>\n<text x=\"2509\" y=\"522.5\" fill=\"#3F566C\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">F</text>\n<text x=\"2552\" y=\"522.5\" fill=\"#223A50\" font-size=\"17\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Consolas,monospace\">actor_id</text>\n<text x=\"2874\" y=\"522.5\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">INT</text>\n</g>\n<g data-field=\"action\"><title>操作名称　VARCHAR(60) NOT NULL</title>\n<text x=\"2552\" y=\"545.5\" fill=\"#223A50\" font-size=\"17\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Consolas,monospace\">action</text>\n<text x=\"2874\" y=\"545.5\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">VARCHAR(60)</text>\n</g>\n<rect x=\"2498\" y=\"551.5\" width=\"386\" height=\"23\" rx=\"0\" fill=\"#F4F7FA\" stroke=\"none\" stroke-width=\"1\"/>\n<g data-field=\"detail\"><title>变更摘要　VARCHAR(800) NOT NULL</title>\n<text x=\"2552\" y=\"568.5\" fill=\"#223A50\" font-size=\"17\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Consolas,monospace\">detail</text>\n<text x=\"2874\" y=\"568.5\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">VARCHAR(800)</text>\n</g>\n<g data-field=\"created_at\"><title>写入时间　DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP</title>\n<text x=\"2552\" y=\"591.5\" fill=\"#223A50\" font-size=\"17\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Consolas,monospace\">created_at</text>\n<text x=\"2874\" y=\"591.5\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">DATETIME</text>\n</g>\n</g>\n<g id=\"entity-sessions\" data-key=\"sessions\"><title>登录会话  仅保存会话令牌的摘要，过期或失效后拒绝访问。</title>\n<rect x=\"3070\" y=\"447.5\" width=\"390\" height=\"145\" rx=\"8\" fill=\"#FFFFFF\" stroke=\"#9AAEBF\" stroke-width=\"2\"/>\n<rect x=\"3070\" y=\"447.5\" width=\"390\" height=\"42\" rx=\"8\" fill=\"#3F566C\" stroke=\"none\" stroke-width=\"1\"/>\n<rect x=\"3070\" y=\"467.5\" width=\"390\" height=\"22\" rx=\"0\" fill=\"#3F566C\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"3083\" y=\"475.5\" fill=\"#FFFFFF\" font-size=\"20\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">登录会话</text>\n<text x=\"3447\" y=\"475.5\" fill=\"#FFFFFF\" font-size=\"19\" font-weight=\"700\" text-anchor=\"end\" font-family=\"Consolas,monospace\">sessions</text>\n<g data-field=\"token_hash\"><title>会话令牌摘要　CHAR(64) PRIMARY KEY</title>\n<text x=\"3083\" y=\"510.5\" fill=\"#3F566C\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">P</text>\n<text x=\"3126\" y=\"510.5\" fill=\"#223A50\" font-size=\"17\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Consolas,monospace\">token_hash</text>\n<text x=\"3448\" y=\"510.5\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">CHAR(64)</text>\n</g>\n<rect x=\"3072\" y=\"516.5\" width=\"386\" height=\"23\" rx=\"0\" fill=\"#F4F7FA\" stroke=\"none\" stroke-width=\"1\"/>\n<g data-field=\"user_id\"><title>用户号　INT NOT NULL</title>\n<text x=\"3083\" y=\"533.5\" fill=\"#3F566C\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">F</text>\n<text x=\"3126\" y=\"533.5\" fill=\"#223A50\" font-size=\"17\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Consolas,monospace\">user_id</text>\n<text x=\"3448\" y=\"533.5\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">INT</text>\n</g>\n<g data-field=\"expires_at\"><title>过期时间　DATETIME NOT NULL</title>\n<text x=\"3083\" y=\"556.5\" fill=\"#3F566C\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">I</text>\n<text x=\"3126\" y=\"556.5\" fill=\"#223A50\" font-size=\"17\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Consolas,monospace\">expires_at</text>\n<text x=\"3448\" y=\"556.5\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">DATETIME</text>\n</g>\n<rect x=\"3072\" y=\"562.5\" width=\"386\" height=\"23\" rx=\"0\" fill=\"#F0F4F8\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"3082\" y=\"579.5\" fill=\"#3F566C\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">I (expires_at)</text>\n</g>\n<g id=\"entity-terms\" data-key=\"terms\"><title>学期  当前学期标志为 1，历史学期为 NULL。唯一约束允许至多一个当前学期。</title>\n<rect x=\"200\" y=\"1016.5\" width=\"390\" height=\"167\" rx=\"8\" fill=\"#FFFFFF\" stroke=\"#58AB9E\" stroke-width=\"2\"/>\n<rect x=\"200\" y=\"1016.5\" width=\"390\" height=\"42\" rx=\"8\" fill=\"#006C65\" stroke=\"none\" stroke-width=\"1\"/>\n<rect x=\"200\" y=\"1036.5\" width=\"390\" height=\"22\" rx=\"0\" fill=\"#006C65\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"213\" y=\"1044.5\" fill=\"#FFFFFF\" font-size=\"20\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">学期</text>\n<text x=\"577\" y=\"1044.5\" fill=\"#FFFFFF\" font-size=\"19\" font-weight=\"700\" text-anchor=\"end\" font-family=\"Consolas,monospace\">terms</text>\n<g data-field=\"id\"><title>学期号　INT AUTO_INCREMENT PRIMARY KEY</title>\n<text x=\"213\" y=\"1079.5\" fill=\"#006C65\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">P</text>\n<text x=\"256\" y=\"1079.5\" fill=\"#223A50\" font-size=\"17\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Consolas,monospace\">id</text>\n<text x=\"578\" y=\"1079.5\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">INT</text>\n</g>\n<rect x=\"202\" y=\"1085.5\" width=\"386\" height=\"23\" rx=\"0\" fill=\"#F4F7FA\" stroke=\"none\" stroke-width=\"1\"/>\n<g data-field=\"name\"><title>学期名称　VARCHAR(40) NOT NULL UNIQUE</title>\n<text x=\"213\" y=\"1102.5\" fill=\"#006C65\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">U</text>\n<text x=\"256\" y=\"1102.5\" fill=\"#223A50\" font-size=\"17\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Consolas,monospace\">name</text>\n<text x=\"578\" y=\"1102.5\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">VARCHAR(40)</text>\n</g>\n<g data-field=\"start_date\"><title>起始日期　DATE NOT NULL</title>\n<text x=\"256\" y=\"1125.5\" fill=\"#223A50\" font-size=\"17\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Consolas,monospace\">start_date</text>\n<text x=\"578\" y=\"1125.5\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">DATE</text>\n</g>\n<rect x=\"202\" y=\"1131.5\" width=\"386\" height=\"23\" rx=\"0\" fill=\"#F4F7FA\" stroke=\"none\" stroke-width=\"1\"/>\n<g data-field=\"end_date\"><title>截止日期　DATE NOT NULL</title>\n<text x=\"256\" y=\"1148.5\" fill=\"#223A50\" font-size=\"17\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Consolas,monospace\">end_date</text>\n<text x=\"578\" y=\"1148.5\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">DATE</text>\n</g>\n<g data-field=\"is_current\"><title>当前为1，归档为空　BOOLEAN NULL UNIQUE</title>\n<text x=\"213\" y=\"1171.5\" fill=\"#006C65\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">U?</text>\n<text x=\"256\" y=\"1171.5\" fill=\"#223A50\" font-size=\"17\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Consolas,monospace\">is_current</text>\n<text x=\"578\" y=\"1171.5\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">BOOLEAN</text>\n</g>\n</g>\n<g id=\"entity-snapshots\" data-key=\"snapshots\"><title>指标快照  按学生和学期追加版本，记录 GPA、挂科数、学分完成率与出勤率。</title>\n<rect x=\"774\" y=\"935\" width=\"390\" height=\"330\" rx=\"8\" fill=\"#FFFFFF\" stroke=\"#58AB9E\" stroke-width=\"2\"/>\n<rect x=\"774\" y=\"935\" width=\"390\" height=\"42\" rx=\"8\" fill=\"#006C65\" stroke=\"none\" stroke-width=\"1\"/>\n<rect x=\"774\" y=\"955\" width=\"390\" height=\"22\" rx=\"0\" fill=\"#006C65\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"787\" y=\"963\" fill=\"#FFFFFF\" font-size=\"20\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">指标快照</text>\n<text x=\"1151\" y=\"963\" fill=\"#FFFFFF\" font-size=\"19\" font-weight=\"700\" text-anchor=\"end\" font-family=\"Consolas,monospace\">snapshots</text>\n<g data-field=\"id\"><title>快照号　INT AUTO_INCREMENT PRIMARY KEY</title>\n<text x=\"787\" y=\"998\" fill=\"#006C65\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">PU</text>\n<text x=\"830\" y=\"998\" fill=\"#223A50\" font-size=\"17\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Consolas,monospace\">id</text>\n<text x=\"1152\" y=\"998\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">INT</text>\n</g>\n<rect x=\"776\" y=\"1004\" width=\"386\" height=\"23\" rx=\"0\" fill=\"#F4F7FA\" stroke=\"none\" stroke-width=\"1\"/>\n<g data-field=\"term_id\"><title>学期号　INT NOT NULL</title>\n<text x=\"787\" y=\"1021\" fill=\"#006C65\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">FU</text>\n<text x=\"830\" y=\"1021\" fill=\"#223A50\" font-size=\"17\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Consolas,monospace\">term_id</text>\n<text x=\"1152\" y=\"1021\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">INT</text>\n</g>\n<g data-field=\"student_id\"><title>学生号　INT NOT NULL</title>\n<text x=\"787\" y=\"1044\" fill=\"#006C65\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">FU</text>\n<text x=\"830\" y=\"1044\" fill=\"#223A50\" font-size=\"17\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Consolas,monospace\">student_id</text>\n<text x=\"1152\" y=\"1044\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">INT</text>\n</g>\n<rect x=\"776\" y=\"1050\" width=\"386\" height=\"23\" rx=\"0\" fill=\"#F4F7FA\" stroke=\"none\" stroke-width=\"1\"/>\n<g data-field=\"version\"><title>学期内版本号　INT NOT NULL</title>\n<text x=\"787\" y=\"1067\" fill=\"#006C65\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">U</text>\n<text x=\"830\" y=\"1067\" fill=\"#223A50\" font-size=\"17\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Consolas,monospace\">version</text>\n<text x=\"1152\" y=\"1067\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">INT</text>\n</g>\n<g data-field=\"gpa\"><title>平均绩点　DECIMAL(3,2) NOT NULL</title>\n<text x=\"830\" y=\"1090\" fill=\"#223A50\" font-size=\"17\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Consolas,monospace\">gpa</text>\n<text x=\"1152\" y=\"1090\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">DECIMAL(3,2)</text>\n</g>\n<rect x=\"776\" y=\"1096\" width=\"386\" height=\"23\" rx=\"0\" fill=\"#F4F7FA\" stroke=\"none\" stroke-width=\"1\"/>\n<g data-field=\"failed\"><title>挂科数　SMALLINT NOT NULL</title>\n<text x=\"830\" y=\"1113\" fill=\"#223A50\" font-size=\"17\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Consolas,monospace\">failed</text>\n<text x=\"1152\" y=\"1113\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">SMALLINT</text>\n</g>\n<g data-field=\"credits\"><title>学分完成率百分数　DECIMAL(5,2) NOT NULL</title>\n<text x=\"830\" y=\"1136\" fill=\"#223A50\" font-size=\"17\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Consolas,monospace\">credits</text>\n<text x=\"1152\" y=\"1136\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">DECIMAL(5,2)</text>\n</g>\n<rect x=\"776\" y=\"1142\" width=\"386\" height=\"23\" rx=\"0\" fill=\"#F4F7FA\" stroke=\"none\" stroke-width=\"1\"/>\n<g data-field=\"attendance\"><title>出勤率百分数　DECIMAL(5,2) NOT NULL</title>\n<text x=\"830\" y=\"1159\" fill=\"#223A50\" font-size=\"17\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Consolas,monospace\">attendance</text>\n<text x=\"1152\" y=\"1159\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">DECIMAL(5,2)</text>\n</g>\n<g data-field=\"created_by\"><title>录入人　INT NOT NULL</title>\n<text x=\"787\" y=\"1182\" fill=\"#006C65\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">F</text>\n<text x=\"830\" y=\"1182\" fill=\"#223A50\" font-size=\"17\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Consolas,monospace\">created_by</text>\n<text x=\"1152\" y=\"1182\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">INT</text>\n</g>\n<rect x=\"776\" y=\"1188\" width=\"386\" height=\"23\" rx=\"0\" fill=\"#F4F7FA\" stroke=\"none\" stroke-width=\"1\"/>\n<g data-field=\"created_at\"><title>采集时间　DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP</title>\n<text x=\"830\" y=\"1205\" fill=\"#223A50\" font-size=\"17\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Consolas,monospace\">created_at</text>\n<text x=\"1152\" y=\"1205\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">DATETIME</text>\n</g>\n<rect x=\"776\" y=\"1211\" width=\"386\" height=\"23\" rx=\"0\" fill=\"#E6F6F1\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"786\" y=\"1228\" fill=\"#006C65\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">U (term_id, student_id, version)</text>\n<rect x=\"776\" y=\"1235\" width=\"386\" height=\"23\" rx=\"0\" fill=\"#E6F6F1\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"786\" y=\"1252\" fill=\"#006C65\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">U (id, term_id, student_id)</text>\n</g>\n<g id=\"entity-students\" data-key=\"students\"><title>学生  复用用户主键，每位学生具有唯一学号，归属一个行政班。</title>\n<rect x=\"1348\" y=\"1039.5\" width=\"390\" height=\"121\" rx=\"8\" fill=\"#FFFFFF\" stroke=\"#83ACD9\" stroke-width=\"2\"/>\n<rect x=\"1348\" y=\"1039.5\" width=\"390\" height=\"42\" rx=\"8\" fill=\"#22569D\" stroke=\"none\" stroke-width=\"1\"/>\n<rect x=\"1348\" y=\"1059.5\" width=\"390\" height=\"22\" rx=\"0\" fill=\"#22569D\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"1361\" y=\"1067.5\" fill=\"#FFFFFF\" font-size=\"20\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">学生</text>\n<text x=\"1725\" y=\"1067.5\" fill=\"#FFFFFF\" font-size=\"19\" font-weight=\"700\" text-anchor=\"end\" font-family=\"Consolas,monospace\">students</text>\n<g data-field=\"id\"><title>学生用户号　INT PRIMARY KEY</title>\n<text x=\"1361\" y=\"1102.5\" fill=\"#22569D\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">PF</text>\n<text x=\"1404\" y=\"1102.5\" fill=\"#223A50\" font-size=\"17\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Consolas,monospace\">id</text>\n<text x=\"1726\" y=\"1102.5\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">INT</text>\n</g>\n<rect x=\"1350\" y=\"1108.5\" width=\"386\" height=\"23\" rx=\"0\" fill=\"#F4F7FA\" stroke=\"none\" stroke-width=\"1\"/>\n<g data-field=\"student_no\"><title>学号　VARCHAR(20) NOT NULL UNIQUE</title>\n<text x=\"1361\" y=\"1125.5\" fill=\"#22569D\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">U</text>\n<text x=\"1404\" y=\"1125.5\" fill=\"#223A50\" font-size=\"17\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Consolas,monospace\">student_no</text>\n<text x=\"1726\" y=\"1125.5\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">VARCHAR(20)</text>\n</g>\n<g data-field=\"class_id\"><title>班级号　INT NOT NULL</title>\n<text x=\"1361\" y=\"1148.5\" fill=\"#22569D\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">F</text>\n<text x=\"1404\" y=\"1148.5\" fill=\"#223A50\" font-size=\"17\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Consolas,monospace\">class_id</text>\n<text x=\"1726\" y=\"1148.5\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">INT</text>\n</g>\n</g>\n<g id=\"entity-alert_events\" data-key=\"alert_events\"><title>预警事件  按发生时间记录单个预警案例的操作与说明。</title>\n<rect x=\"1922\" y=\"1005\" width=\"390\" height=\"190\" rx=\"8\" fill=\"#FFFFFF\" stroke=\"#D49C65\" stroke-width=\"2\"/>\n<rect x=\"1922\" y=\"1005\" width=\"390\" height=\"42\" rx=\"8\" fill=\"#A04916\" stroke=\"none\" stroke-width=\"1\"/>\n<rect x=\"1922\" y=\"1025\" width=\"390\" height=\"22\" rx=\"0\" fill=\"#A04916\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"1935\" y=\"1033\" fill=\"#FFFFFF\" font-size=\"20\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">预警事件</text>\n<text x=\"2299\" y=\"1033\" fill=\"#FFFFFF\" font-size=\"19\" font-weight=\"700\" text-anchor=\"end\" font-family=\"Consolas,monospace\">alert_events</text>\n<g data-field=\"id\"><title>事件号　INT AUTO_INCREMENT PRIMARY KEY</title>\n<text x=\"1935\" y=\"1068\" fill=\"#A04916\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">P</text>\n<text x=\"1978\" y=\"1068\" fill=\"#223A50\" font-size=\"17\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Consolas,monospace\">id</text>\n<text x=\"2300\" y=\"1068\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">INT</text>\n</g>\n<rect x=\"1924\" y=\"1074\" width=\"386\" height=\"23\" rx=\"0\" fill=\"#F4F7FA\" stroke=\"none\" stroke-width=\"1\"/>\n<g data-field=\"alert_id\"><title>预警号　INT NOT NULL</title>\n<text x=\"1935\" y=\"1091\" fill=\"#A04916\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">F</text>\n<text x=\"1978\" y=\"1091\" fill=\"#223A50\" font-size=\"17\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Consolas,monospace\">alert_id</text>\n<text x=\"2300\" y=\"1091\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">INT</text>\n</g>\n<g data-field=\"actor_id\"><title>操作人　INT NOT NULL</title>\n<text x=\"1935\" y=\"1114\" fill=\"#A04916\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">F</text>\n<text x=\"1978\" y=\"1114\" fill=\"#223A50\" font-size=\"17\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Consolas,monospace\">actor_id</text>\n<text x=\"2300\" y=\"1114\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">INT</text>\n</g>\n<rect x=\"1924\" y=\"1120\" width=\"386\" height=\"23\" rx=\"0\" fill=\"#F4F7FA\" stroke=\"none\" stroke-width=\"1\"/>\n<g data-field=\"action\"><title>操作类型　VARCHAR(32) NOT NULL</title>\n<text x=\"1978\" y=\"1137\" fill=\"#223A50\" font-size=\"17\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Consolas,monospace\">action</text>\n<text x=\"2300\" y=\"1137\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">VARCHAR(32)</text>\n</g>\n<g data-field=\"detail\"><title>事件详情　VARCHAR(800) NOT NULL</title>\n<text x=\"1978\" y=\"1160\" fill=\"#223A50\" font-size=\"17\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Consolas,monospace\">detail</text>\n<text x=\"2300\" y=\"1160\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">VARCHAR(800)</text>\n</g>\n<rect x=\"1924\" y=\"1166\" width=\"386\" height=\"23\" rx=\"0\" fill=\"#F4F7FA\" stroke=\"none\" stroke-width=\"1\"/>\n<g data-field=\"created_at\"><title>发生时间　DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP</title>\n<text x=\"1978\" y=\"1183\" fill=\"#223A50\" font-size=\"17\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Consolas,monospace\">created_at</text>\n<text x=\"2300\" y=\"1183\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">DATETIME</text>\n</g>\n</g>\n<g id=\"entity-notices\" data-key=\"notices\"><title>站内通知  按用户保存预警相关消息，未读时已读时间为空。</title>\n<rect x=\"2496\" y=\"981.5\" width=\"390\" height=\"237\" rx=\"8\" fill=\"#FFFFFF\" stroke=\"#9AAEBF\" stroke-width=\"2\"/>\n<rect x=\"2496\" y=\"981.5\" width=\"390\" height=\"42\" rx=\"8\" fill=\"#3F566C\" stroke=\"none\" stroke-width=\"1\"/>\n<rect x=\"2496\" y=\"1001.5\" width=\"390\" height=\"22\" rx=\"0\" fill=\"#3F566C\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"2509\" y=\"1009.5\" fill=\"#FFFFFF\" font-size=\"20\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">站内通知</text>\n<text x=\"2873\" y=\"1009.5\" fill=\"#FFFFFF\" font-size=\"19\" font-weight=\"700\" text-anchor=\"end\" font-family=\"Consolas,monospace\">notices</text>\n<g data-field=\"id\"><title>通知号　INT AUTO_INCREMENT PRIMARY KEY</title>\n<text x=\"2509\" y=\"1044.5\" fill=\"#3F566C\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">P</text>\n<text x=\"2552\" y=\"1044.5\" fill=\"#223A50\" font-size=\"17\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Consolas,monospace\">id</text>\n<text x=\"2874\" y=\"1044.5\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">INT</text>\n</g>\n<rect x=\"2498\" y=\"1050.5\" width=\"386\" height=\"23\" rx=\"0\" fill=\"#F4F7FA\" stroke=\"none\" stroke-width=\"1\"/>\n<g data-field=\"user_id\"><title>收件人　INT NOT NULL</title>\n<text x=\"2509\" y=\"1067.5\" fill=\"#3F566C\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">F</text>\n<text x=\"2552\" y=\"1067.5\" fill=\"#223A50\" font-size=\"17\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Consolas,monospace\">user_id</text>\n<text x=\"2874\" y=\"1067.5\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">INT</text>\n</g>\n<g data-field=\"alert_id\"><title>关联预警号　INT NOT NULL</title>\n<text x=\"2509\" y=\"1090.5\" fill=\"#3F566C\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">F</text>\n<text x=\"2552\" y=\"1090.5\" fill=\"#223A50\" font-size=\"17\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Consolas,monospace\">alert_id</text>\n<text x=\"2874\" y=\"1090.5\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">INT</text>\n</g>\n<rect x=\"2498\" y=\"1096.5\" width=\"386\" height=\"23\" rx=\"0\" fill=\"#F4F7FA\" stroke=\"none\" stroke-width=\"1\"/>\n<g data-field=\"title\"><title>通知标题　VARCHAR(80) NOT NULL</title>\n<text x=\"2552\" y=\"1113.5\" fill=\"#223A50\" font-size=\"17\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Consolas,monospace\">title</text>\n<text x=\"2874\" y=\"1113.5\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">VARCHAR(80)</text>\n</g>\n<g data-field=\"content\"><title>通知正文　VARCHAR(800) NOT NULL</title>\n<text x=\"2552\" y=\"1136.5\" fill=\"#223A50\" font-size=\"17\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Consolas,monospace\">content</text>\n<text x=\"2874\" y=\"1136.5\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">VARCHAR(800)</text>\n</g>\n<rect x=\"2498\" y=\"1142.5\" width=\"386\" height=\"23\" rx=\"0\" fill=\"#F4F7FA\" stroke=\"none\" stroke-width=\"1\"/>\n<g data-field=\"read_at\"><title>已读时间　DATETIME NULL</title>\n<text x=\"2509\" y=\"1159.5\" fill=\"#3F566C\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">I?</text>\n<text x=\"2552\" y=\"1159.5\" fill=\"#223A50\" font-size=\"17\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Consolas,monospace\">read_at</text>\n<text x=\"2874\" y=\"1159.5\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">DATETIME</text>\n</g>\n<g data-field=\"created_at\"><title>发送时间　DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP</title>\n<text x=\"2509\" y=\"1182.5\" fill=\"#3F566C\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">I</text>\n<text x=\"2552\" y=\"1182.5\" fill=\"#223A50\" font-size=\"17\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Consolas,monospace\">created_at</text>\n<text x=\"2874\" y=\"1182.5\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">DATETIME</text>\n</g>\n<rect x=\"2498\" y=\"1188.5\" width=\"386\" height=\"23\" rx=\"0\" fill=\"#F0F4F8\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"2508\" y=\"1205.5\" fill=\"#3F566C\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">I (read_at, created_at)</text>\n</g>\n<g id=\"entity-mentors\" data-key=\"mentors\"><title>帮扶人  复用用户主键，记录导师、学长或教师等类型。</title>\n<rect x=\"3070\" y=\"1051\" width=\"390\" height=\"98\" rx=\"8\" fill=\"#FFFFFF\" stroke=\"#83ACD9\" stroke-width=\"2\"/>\n<rect x=\"3070\" y=\"1051\" width=\"390\" height=\"42\" rx=\"8\" fill=\"#22569D\" stroke=\"none\" stroke-width=\"1\"/>\n<rect x=\"3070\" y=\"1071\" width=\"390\" height=\"22\" rx=\"0\" fill=\"#22569D\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"3083\" y=\"1079\" fill=\"#FFFFFF\" font-size=\"20\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">帮扶人</text>\n<text x=\"3447\" y=\"1079\" fill=\"#FFFFFF\" font-size=\"19\" font-weight=\"700\" text-anchor=\"end\" font-family=\"Consolas,monospace\">mentors</text>\n<g data-field=\"id\"><title>帮扶人用户号　INT PRIMARY KEY</title>\n<text x=\"3083\" y=\"1114\" fill=\"#22569D\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">PF</text>\n<text x=\"3126\" y=\"1114\" fill=\"#223A50\" font-size=\"17\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Consolas,monospace\">id</text>\n<text x=\"3448\" y=\"1114\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">INT</text>\n</g>\n<rect x=\"3072\" y=\"1120\" width=\"386\" height=\"23\" rx=\"0\" fill=\"#F4F7FA\" stroke=\"none\" stroke-width=\"1\"/>\n<g data-field=\"title\"><title>帮扶人类型　VARCHAR(30) NOT NULL</title>\n<text x=\"3126\" y=\"1137\" fill=\"#223A50\" font-size=\"17\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Consolas,monospace\">title</text>\n<text x=\"3448\" y=\"1137\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">VARCHAR(30)</text>\n</g>\n</g>\n<g id=\"entity-reviews\" data-key=\"reviews\"><title>解除审批  每份评估至多对应一次审批，保留审批人、时间、决定和意见。</title>\n<rect x=\"3644\" y=\"1005\" width=\"390\" height=\"190\" rx=\"8\" fill=\"#FFFFFF\" stroke=\"#A58ED0\" stroke-width=\"2\"/>\n<rect x=\"3644\" y=\"1005\" width=\"390\" height=\"42\" rx=\"8\" fill=\"#6042A2\" stroke=\"none\" stroke-width=\"1\"/>\n<rect x=\"3644\" y=\"1025\" width=\"390\" height=\"22\" rx=\"0\" fill=\"#6042A2\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"3657\" y=\"1033\" fill=\"#FFFFFF\" font-size=\"20\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">解除审批</text>\n<text x=\"4021\" y=\"1033\" fill=\"#FFFFFF\" font-size=\"19\" font-weight=\"700\" text-anchor=\"end\" font-family=\"Consolas,monospace\">reviews</text>\n<g data-field=\"id\"><title>审批号　INT AUTO_INCREMENT PRIMARY KEY</title>\n<text x=\"3657\" y=\"1068\" fill=\"#6042A2\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">P</text>\n<text x=\"3700\" y=\"1068\" fill=\"#223A50\" font-size=\"17\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Consolas,monospace\">id</text>\n<text x=\"4022\" y=\"1068\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">INT</text>\n</g>\n<rect x=\"3646\" y=\"1074\" width=\"386\" height=\"23\" rx=\"0\" fill=\"#F4F7FA\" stroke=\"none\" stroke-width=\"1\"/>\n<g data-field=\"evaluation_id\"><title>评估号　INT NOT NULL UNIQUE</title>\n<text x=\"3657\" y=\"1091\" fill=\"#6042A2\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">FU</text>\n<text x=\"3700\" y=\"1091\" fill=\"#223A50\" font-size=\"17\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Consolas,monospace\">evaluation_id</text>\n<text x=\"4022\" y=\"1091\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">INT</text>\n</g>\n<g data-field=\"reviewer_id\"><title>审批人　INT NOT NULL</title>\n<text x=\"3657\" y=\"1114\" fill=\"#6042A2\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">F</text>\n<text x=\"3700\" y=\"1114\" fill=\"#223A50\" font-size=\"17\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Consolas,monospace\">reviewer_id</text>\n<text x=\"4022\" y=\"1114\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">INT</text>\n</g>\n<rect x=\"3646\" y=\"1120\" width=\"386\" height=\"23\" rx=\"0\" fill=\"#F4F7FA\" stroke=\"none\" stroke-width=\"1\"/>\n<g data-field=\"decision\"><title>审批决定　ENUM(&#x27;approve&#x27;,&#x27;reject&#x27;) NOT NULL</title>\n<text x=\"3700\" y=\"1137\" fill=\"#223A50\" font-size=\"17\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Consolas,monospace\">decision</text>\n<text x=\"4022\" y=\"1137\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">ENUM</text>\n</g>\n<g data-field=\"comment\"><title>审批意见　VARCHAR(500) NOT NULL</title>\n<text x=\"3700\" y=\"1160\" fill=\"#223A50\" font-size=\"17\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Consolas,monospace\">comment</text>\n<text x=\"4022\" y=\"1160\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">VARCHAR(500)</text>\n</g>\n<rect x=\"3646\" y=\"1166\" width=\"386\" height=\"23\" rx=\"0\" fill=\"#F4F7FA\" stroke=\"none\" stroke-width=\"1\"/>\n<g data-field=\"created_at\"><title>审批时间　DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP</title>\n<text x=\"3700\" y=\"1183\" fill=\"#223A50\" font-size=\"17\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Consolas,monospace\">created_at</text>\n<text x=\"4022\" y=\"1183\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">DATETIME</text>\n</g>\n</g>\n<g id=\"entity-alert_matches\" data-key=\"alert_matches\"><title>命中依据  关联批次、规则、快照与预警单。证据保留当次规则内容，供事后复核。</title>\n<rect x=\"200\" y=\"1573\" width=\"390\" height=\"214\" rx=\"8\" fill=\"#FFFFFF\" stroke=\"#D49C65\" stroke-width=\"2\"/>\n<rect x=\"200\" y=\"1573\" width=\"390\" height=\"42\" rx=\"8\" fill=\"#A04916\" stroke=\"none\" stroke-width=\"1\"/>\n<rect x=\"200\" y=\"1593\" width=\"390\" height=\"22\" rx=\"0\" fill=\"#A04916\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"213\" y=\"1601\" fill=\"#FFFFFF\" font-size=\"20\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">命中依据</text>\n<text x=\"577\" y=\"1601\" fill=\"#FFFFFF\" font-size=\"19\" font-weight=\"700\" text-anchor=\"end\" font-family=\"Consolas,monospace\">alert_matches</text>\n<g data-field=\"id\"><title>命中号　INT AUTO_INCREMENT PRIMARY KEY</title>\n<text x=\"213\" y=\"1636\" fill=\"#A04916\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">P</text>\n<text x=\"256\" y=\"1636\" fill=\"#223A50\" font-size=\"17\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Consolas,monospace\">id</text>\n<text x=\"578\" y=\"1636\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">INT</text>\n</g>\n<rect x=\"202\" y=\"1642\" width=\"386\" height=\"23\" rx=\"0\" fill=\"#F4F7FA\" stroke=\"none\" stroke-width=\"1\"/>\n<g data-field=\"alert_id\"><title>预警号　INT NOT NULL</title>\n<text x=\"213\" y=\"1659\" fill=\"#A04916\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">FU</text>\n<text x=\"256\" y=\"1659\" fill=\"#223A50\" font-size=\"17\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Consolas,monospace\">alert_id</text>\n<text x=\"578\" y=\"1659\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">INT</text>\n</g>\n<g data-field=\"scan_id\"><title>批次号　INT NOT NULL</title>\n<text x=\"213\" y=\"1682\" fill=\"#A04916\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">FU</text>\n<text x=\"256\" y=\"1682\" fill=\"#223A50\" font-size=\"17\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Consolas,monospace\">scan_id</text>\n<text x=\"578\" y=\"1682\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">INT</text>\n</g>\n<rect x=\"202\" y=\"1688\" width=\"386\" height=\"23\" rx=\"0\" fill=\"#F4F7FA\" stroke=\"none\" stroke-width=\"1\"/>\n<g data-field=\"snapshot_id\"><title>依据快照号　INT NOT NULL</title>\n<text x=\"213\" y=\"1705\" fill=\"#A04916\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">F</text>\n<text x=\"256\" y=\"1705\" fill=\"#223A50\" font-size=\"17\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Consolas,monospace\">snapshot_id</text>\n<text x=\"578\" y=\"1705\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">INT</text>\n</g>\n<g data-field=\"rule_id\"><title>规则号　INT NOT NULL</title>\n<text x=\"213\" y=\"1728\" fill=\"#A04916\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">FU</text>\n<text x=\"256\" y=\"1728\" fill=\"#223A50\" font-size=\"17\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Consolas,monospace\">rule_id</text>\n<text x=\"578\" y=\"1728\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">INT</text>\n</g>\n<rect x=\"202\" y=\"1734\" width=\"386\" height=\"23\" rx=\"0\" fill=\"#F4F7FA\" stroke=\"none\" stroke-width=\"1\"/>\n<g data-field=\"evidence\"><title>当次规则与实测值　JSON NOT NULL</title>\n<text x=\"256\" y=\"1751\" fill=\"#223A50\" font-size=\"17\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Consolas,monospace\">evidence</text>\n<text x=\"578\" y=\"1751\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">JSON</text>\n</g>\n<rect x=\"202\" y=\"1757\" width=\"386\" height=\"23\" rx=\"0\" fill=\"#FFF2E6\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"212\" y=\"1774\" fill=\"#A04916\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">U (alert_id, scan_id, rule_id)</text>\n</g>\n<g id=\"entity-alerts\" data-key=\"alerts\"><title>预警单  每名学生每学期至多一单。复合外键保证定级所用快照与学生、学期一致。</title>\n<rect x=\"1348\" y=\"1515\" width=\"390\" height=\"330\" rx=\"8\" fill=\"#FFFFFF\" stroke=\"#D49C65\" stroke-width=\"2\"/>\n<rect x=\"1348\" y=\"1515\" width=\"390\" height=\"42\" rx=\"8\" fill=\"#A04916\" stroke=\"none\" stroke-width=\"1\"/>\n<rect x=\"1348\" y=\"1535\" width=\"390\" height=\"22\" rx=\"0\" fill=\"#A04916\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"1361\" y=\"1543\" fill=\"#FFFFFF\" font-size=\"20\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">预警单</text>\n<text x=\"1725\" y=\"1543\" fill=\"#FFFFFF\" font-size=\"19\" font-weight=\"700\" text-anchor=\"end\" font-family=\"Consolas,monospace\">alerts</text>\n<g data-field=\"id\"><title>预警号　INT AUTO_INCREMENT PRIMARY KEY</title>\n<text x=\"1361\" y=\"1578\" fill=\"#A04916\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">P</text>\n<text x=\"1404\" y=\"1578\" fill=\"#223A50\" font-size=\"17\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Consolas,monospace\">id</text>\n<text x=\"1726\" y=\"1578\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">INT</text>\n</g>\n<rect x=\"1350\" y=\"1584\" width=\"386\" height=\"23\" rx=\"0\" fill=\"#F4F7FA\" stroke=\"none\" stroke-width=\"1\"/>\n<g data-field=\"student_id\"><title>学生号　INT NOT NULL</title>\n<text x=\"1361\" y=\"1601\" fill=\"#A04916\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">FU</text>\n<text x=\"1404\" y=\"1601\" fill=\"#223A50\" font-size=\"17\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Consolas,monospace\">student_id</text>\n<text x=\"1726\" y=\"1601\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">INT</text>\n</g>\n<g data-field=\"term_id\"><title>学期号　INT NOT NULL</title>\n<text x=\"1361\" y=\"1624\" fill=\"#A04916\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">FU</text>\n<text x=\"1404\" y=\"1624\" fill=\"#223A50\" font-size=\"17\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Consolas,monospace\">term_id</text>\n<text x=\"1726\" y=\"1624\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">INT</text>\n</g>\n<rect x=\"1350\" y=\"1630\" width=\"386\" height=\"23\" rx=\"0\" fill=\"#F4F7FA\" stroke=\"none\" stroke-width=\"1\"/>\n<g data-field=\"level_id\"><title>当前等级　TINYINT NOT NULL</title>\n<text x=\"1361\" y=\"1647\" fill=\"#A04916\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">F</text>\n<text x=\"1404\" y=\"1647\" fill=\"#223A50\" font-size=\"17\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Consolas,monospace\">level_id</text>\n<text x=\"1726\" y=\"1647\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">TINYINT</text>\n</g>\n<g data-field=\"snapshot_id\"><title>定级快照号　INT NOT NULL</title>\n<text x=\"1361\" y=\"1670\" fill=\"#A04916\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">F</text>\n<text x=\"1404\" y=\"1670\" fill=\"#223A50\" font-size=\"17\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Consolas,monospace\">snapshot_id</text>\n<text x=\"1726\" y=\"1670\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">INT</text>\n</g>\n<rect x=\"1350\" y=\"1676\" width=\"386\" height=\"23\" rx=\"0\" fill=\"#F4F7FA\" stroke=\"none\" stroke-width=\"1\"/>\n<g data-field=\"status\"><title>处理状态　ENUM(&#x27;pending&#x27;,&#x27;active&#x27;,&#x27;review&#x27;,&#x27;closed&#x27;) NOT NULL DEFAULT &#x27;pending&#x27;</title>\n<text x=\"1361\" y=\"1693\" fill=\"#A04916\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">I</text>\n<text x=\"1404\" y=\"1693\" fill=\"#223A50\" font-size=\"17\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Consolas,monospace\">status</text>\n<text x=\"1726\" y=\"1693\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">ENUM</text>\n</g>\n<g data-field=\"reason\"><title>预警原因　VARCHAR(500) NOT NULL</title>\n<text x=\"1404\" y=\"1716\" fill=\"#223A50\" font-size=\"17\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Consolas,monospace\">reason</text>\n<text x=\"1726\" y=\"1716\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">VARCHAR(500)</text>\n</g>\n<rect x=\"1350\" y=\"1722\" width=\"386\" height=\"23\" rx=\"0\" fill=\"#F4F7FA\" stroke=\"none\" stroke-width=\"1\"/>\n<g data-field=\"created_at\"><title>预警时间　DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP</title>\n<text x=\"1404\" y=\"1739\" fill=\"#223A50\" font-size=\"17\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Consolas,monospace\">created_at</text>\n<text x=\"1726\" y=\"1739\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">DATETIME</text>\n</g>\n<g data-field=\"updated_at\"><title>更新时间　DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP</title>\n<text x=\"1361\" y=\"1762\" fill=\"#A04916\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">I</text>\n<text x=\"1404\" y=\"1762\" fill=\"#223A50\" font-size=\"17\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Consolas,monospace\">updated_at</text>\n<text x=\"1726\" y=\"1762\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">DATETIME</text>\n</g>\n<rect x=\"1350\" y=\"1768\" width=\"386\" height=\"23\" rx=\"0\" fill=\"#F4F7FA\" stroke=\"none\" stroke-width=\"1\"/>\n<g data-field=\"closed_at\"><title>解除时间　DATETIME NULL</title>\n<text x=\"1361\" y=\"1785\" fill=\"#A04916\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">?</text>\n<text x=\"1404\" y=\"1785\" fill=\"#223A50\" font-size=\"17\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Consolas,monospace\">closed_at</text>\n<text x=\"1726\" y=\"1785\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">DATETIME</text>\n</g>\n<rect x=\"1350\" y=\"1791\" width=\"386\" height=\"23\" rx=\"0\" fill=\"#FFF2E6\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"1360\" y=\"1808\" fill=\"#A04916\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">U (student_id, term_id)</text>\n<rect x=\"1350\" y=\"1815\" width=\"386\" height=\"23\" rx=\"0\" fill=\"#FFF2E6\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"1360\" y=\"1832\" fill=\"#A04916\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">I (status, updated_at)</text>\n</g>\n<g id=\"entity-assignments\" data-key=\"assignments\"><title>派发单  一个预警单至多派发一次。派发单指定帮扶人、措施、计划和截止日期。</title>\n<rect x=\"3070\" y=\"1562\" width=\"390\" height=\"236\" rx=\"8\" fill=\"#FFFFFF\" stroke=\"#A58ED0\" stroke-width=\"2\"/>\n<rect x=\"3070\" y=\"1562\" width=\"390\" height=\"42\" rx=\"8\" fill=\"#6042A2\" stroke=\"none\" stroke-width=\"1\"/>\n<rect x=\"3070\" y=\"1582\" width=\"390\" height=\"22\" rx=\"0\" fill=\"#6042A2\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"3083\" y=\"1590\" fill=\"#FFFFFF\" font-size=\"20\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">派发单</text>\n<text x=\"3447\" y=\"1590\" fill=\"#FFFFFF\" font-size=\"19\" font-weight=\"700\" text-anchor=\"end\" font-family=\"Consolas,monospace\">assignments</text>\n<g data-field=\"id\"><title>派发号　INT AUTO_INCREMENT PRIMARY KEY</title>\n<text x=\"3083\" y=\"1625\" fill=\"#6042A2\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">P</text>\n<text x=\"3126\" y=\"1625\" fill=\"#223A50\" font-size=\"17\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Consolas,monospace\">id</text>\n<text x=\"3448\" y=\"1625\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">INT</text>\n</g>\n<rect x=\"3072\" y=\"1631\" width=\"386\" height=\"23\" rx=\"0\" fill=\"#F4F7FA\" stroke=\"none\" stroke-width=\"1\"/>\n<g data-field=\"alert_id\"><title>预警号　INT NOT NULL UNIQUE</title>\n<text x=\"3083\" y=\"1648\" fill=\"#6042A2\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">FU</text>\n<text x=\"3126\" y=\"1648\" fill=\"#223A50\" font-size=\"17\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Consolas,monospace\">alert_id</text>\n<text x=\"3448\" y=\"1648\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">INT</text>\n</g>\n<g data-field=\"mentor_id\"><title>帮扶人　INT NOT NULL</title>\n<text x=\"3083\" y=\"1671\" fill=\"#6042A2\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">F</text>\n<text x=\"3126\" y=\"1671\" fill=\"#223A50\" font-size=\"17\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Consolas,monospace\">mentor_id</text>\n<text x=\"3448\" y=\"1671\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">INT</text>\n</g>\n<rect x=\"3072\" y=\"1677\" width=\"386\" height=\"23\" rx=\"0\" fill=\"#F4F7FA\" stroke=\"none\" stroke-width=\"1\"/>\n<g data-field=\"measure_id\"><title>措施号　INT NOT NULL</title>\n<text x=\"3083\" y=\"1694\" fill=\"#6042A2\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">F</text>\n<text x=\"3126\" y=\"1694\" fill=\"#223A50\" font-size=\"17\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Consolas,monospace\">measure_id</text>\n<text x=\"3448\" y=\"1694\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">INT</text>\n</g>\n<g data-field=\"assigned_by\"><title>派发人　INT NOT NULL</title>\n<text x=\"3083\" y=\"1717\" fill=\"#6042A2\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">F</text>\n<text x=\"3126\" y=\"1717\" fill=\"#223A50\" font-size=\"17\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Consolas,monospace\">assigned_by</text>\n<text x=\"3448\" y=\"1717\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">INT</text>\n</g>\n<rect x=\"3072\" y=\"1723\" width=\"386\" height=\"23\" rx=\"0\" fill=\"#F4F7FA\" stroke=\"none\" stroke-width=\"1\"/>\n<g data-field=\"plan\"><title>帮扶计划　VARCHAR(500) NOT NULL</title>\n<text x=\"3126\" y=\"1740\" fill=\"#223A50\" font-size=\"17\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Consolas,monospace\">plan</text>\n<text x=\"3448\" y=\"1740\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">VARCHAR(500)</text>\n</g>\n<g data-field=\"due_date\"><title>计划截止日　DATE NOT NULL</title>\n<text x=\"3126\" y=\"1763\" fill=\"#223A50\" font-size=\"17\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Consolas,monospace\">due_date</text>\n<text x=\"3448\" y=\"1763\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">DATE</text>\n</g>\n<rect x=\"3072\" y=\"1769\" width=\"386\" height=\"23\" rx=\"0\" fill=\"#F4F7FA\" stroke=\"none\" stroke-width=\"1\"/>\n<g data-field=\"created_at\"><title>派发时间　DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP</title>\n<text x=\"3126\" y=\"1786\" fill=\"#223A50\" font-size=\"17\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Consolas,monospace\">created_at</text>\n<text x=\"3448\" y=\"1786\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">DATETIME</text>\n</g>\n</g>\n<g id=\"entity-evaluations\" data-key=\"evaluations\"><title>效果评估  帮扶人申请解除预警时提交，驳回后可再次评估。</title>\n<rect x=\"3644\" y=\"1596.5\" width=\"390\" height=\"167\" rx=\"8\" fill=\"#FFFFFF\" stroke=\"#A58ED0\" stroke-width=\"2\"/>\n<rect x=\"3644\" y=\"1596.5\" width=\"390\" height=\"42\" rx=\"8\" fill=\"#6042A2\" stroke=\"none\" stroke-width=\"1\"/>\n<rect x=\"3644\" y=\"1616.5\" width=\"390\" height=\"22\" rx=\"0\" fill=\"#6042A2\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"3657\" y=\"1624.5\" fill=\"#FFFFFF\" font-size=\"20\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">效果评估</text>\n<text x=\"4021\" y=\"1624.5\" fill=\"#FFFFFF\" font-size=\"19\" font-weight=\"700\" text-anchor=\"end\" font-family=\"Consolas,monospace\">evaluations</text>\n<g data-field=\"id\"><title>评估号　INT AUTO_INCREMENT PRIMARY KEY</title>\n<text x=\"3657\" y=\"1659.5\" fill=\"#6042A2\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">P</text>\n<text x=\"3700\" y=\"1659.5\" fill=\"#223A50\" font-size=\"17\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Consolas,monospace\">id</text>\n<text x=\"4022\" y=\"1659.5\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">INT</text>\n</g>\n<rect x=\"3646\" y=\"1665.5\" width=\"386\" height=\"23\" rx=\"0\" fill=\"#F4F7FA\" stroke=\"none\" stroke-width=\"1\"/>\n<g data-field=\"assignment_id\"><title>派发号　INT NOT NULL</title>\n<text x=\"3657\" y=\"1682.5\" fill=\"#6042A2\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">F</text>\n<text x=\"3700\" y=\"1682.5\" fill=\"#223A50\" font-size=\"17\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Consolas,monospace\">assignment_id</text>\n<text x=\"4022\" y=\"1682.5\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">INT</text>\n</g>\n<g data-field=\"summary\"><title>评估说明　VARCHAR(500) NOT NULL</title>\n<text x=\"3700\" y=\"1705.5\" fill=\"#223A50\" font-size=\"17\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Consolas,monospace\">summary</text>\n<text x=\"4022\" y=\"1705.5\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">VARCHAR(500)</text>\n</g>\n<rect x=\"3646\" y=\"1711.5\" width=\"386\" height=\"23\" rx=\"0\" fill=\"#F4F7FA\" stroke=\"none\" stroke-width=\"1\"/>\n<g data-field=\"score\"><title>效果评分　TINYINT NOT NULL</title>\n<text x=\"3700\" y=\"1728.5\" fill=\"#223A50\" font-size=\"17\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Consolas,monospace\">score</text>\n<text x=\"4022\" y=\"1728.5\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">TINYINT</text>\n</g>\n<g data-field=\"created_at\"><title>申请时间　DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP</title>\n<text x=\"3700\" y=\"1751.5\" fill=\"#223A50\" font-size=\"17\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Consolas,monospace\">created_at</text>\n<text x=\"4022\" y=\"1751.5\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">DATETIME</text>\n</g>\n</g>\n<g id=\"entity-rules\" data-key=\"rules\"><title>预警规则  一条启用规则按全部满足或任一满足组合条件，命中后给出风险级别。</title>\n<rect x=\"200\" y=\"2095.4\" width=\"390\" height=\"190\" rx=\"8\" fill=\"#FFFFFF\" stroke=\"#58AB9E\" stroke-width=\"2\"/>\n<rect x=\"200\" y=\"2095.4\" width=\"390\" height=\"42\" rx=\"8\" fill=\"#006C65\" stroke=\"none\" stroke-width=\"1\"/>\n<rect x=\"200\" y=\"2115.4\" width=\"390\" height=\"22\" rx=\"0\" fill=\"#006C65\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"213\" y=\"2123.4\" fill=\"#FFFFFF\" font-size=\"20\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">预警规则</text>\n<text x=\"577\" y=\"2123.4\" fill=\"#FFFFFF\" font-size=\"19\" font-weight=\"700\" text-anchor=\"end\" font-family=\"Consolas,monospace\">rules</text>\n<g data-field=\"id\"><title>规则号　INT AUTO_INCREMENT PRIMARY KEY</title>\n<text x=\"213\" y=\"2158.4\" fill=\"#006C65\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">P</text>\n<text x=\"256\" y=\"2158.4\" fill=\"#223A50\" font-size=\"17\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Consolas,monospace\">id</text>\n<text x=\"578\" y=\"2158.4\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">INT</text>\n</g>\n<rect x=\"202\" y=\"2164.4\" width=\"386\" height=\"23\" rx=\"0\" fill=\"#F4F7FA\" stroke=\"none\" stroke-width=\"1\"/>\n<g data-field=\"name\"><title>规则名称　VARCHAR(60) NOT NULL UNIQUE</title>\n<text x=\"213\" y=\"2181.4\" fill=\"#006C65\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">U</text>\n<text x=\"256\" y=\"2181.4\" fill=\"#223A50\" font-size=\"17\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Consolas,monospace\">name</text>\n<text x=\"578\" y=\"2181.4\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">VARCHAR(60)</text>\n</g>\n<g data-field=\"level_id\"><title>命中等级　TINYINT NOT NULL</title>\n<text x=\"213\" y=\"2204.4\" fill=\"#006C65\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">F</text>\n<text x=\"256\" y=\"2204.4\" fill=\"#223A50\" font-size=\"17\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Consolas,monospace\">level_id</text>\n<text x=\"578\" y=\"2204.4\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">TINYINT</text>\n</g>\n<rect x=\"202\" y=\"2210.4\" width=\"386\" height=\"23\" rx=\"0\" fill=\"#F4F7FA\" stroke=\"none\" stroke-width=\"1\"/>\n<g data-field=\"logic_mode\"><title>全部或任一　ENUM(&#x27;all&#x27;,&#x27;any&#x27;) NOT NULL</title>\n<text x=\"256\" y=\"2227.4\" fill=\"#223A50\" font-size=\"17\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Consolas,monospace\">logic_mode</text>\n<text x=\"578\" y=\"2227.4\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">ENUM</text>\n</g>\n<g data-field=\"enabled\"><title>是否启用　BOOLEAN NOT NULL DEFAULT TRUE</title>\n<text x=\"256\" y=\"2250.4\" fill=\"#223A50\" font-size=\"17\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Consolas,monospace\">enabled</text>\n<text x=\"578\" y=\"2250.4\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">BOOLEAN</text>\n</g>\n<rect x=\"202\" y=\"2256.4\" width=\"386\" height=\"23\" rx=\"0\" fill=\"#F4F7FA\" stroke=\"none\" stroke-width=\"1\"/>\n<g data-field=\"updated_at\"><title>修改时间　DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP</title>\n<text x=\"256\" y=\"2273.4\" fill=\"#223A50\" font-size=\"17\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Consolas,monospace\">updated_at</text>\n<text x=\"578\" y=\"2273.4\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">DATETIME</text>\n</g>\n</g>\n<g id=\"entity-levels\" data-key=\"levels\"><title>风险等级  以数值 1、2、3 依次表示黄色、橙色、红色风险。</title>\n<rect x=\"774\" y=\"2141.4\" width=\"390\" height=\"98\" rx=\"8\" fill=\"#FFFFFF\" stroke=\"#58AB9E\" stroke-width=\"2\"/>\n<rect x=\"774\" y=\"2141.4\" width=\"390\" height=\"42\" rx=\"8\" fill=\"#006C65\" stroke=\"none\" stroke-width=\"1\"/>\n<rect x=\"774\" y=\"2161.4\" width=\"390\" height=\"22\" rx=\"0\" fill=\"#006C65\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"787\" y=\"2169.4\" fill=\"#FFFFFF\" font-size=\"20\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">风险等级</text>\n<text x=\"1151\" y=\"2169.4\" fill=\"#FFFFFF\" font-size=\"19\" font-weight=\"700\" text-anchor=\"end\" font-family=\"Consolas,monospace\">levels</text>\n<g data-field=\"id\"><title>等级号　TINYINT PRIMARY KEY</title>\n<text x=\"787\" y=\"2204.4\" fill=\"#006C65\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">P</text>\n<text x=\"830\" y=\"2204.4\" fill=\"#223A50\" font-size=\"17\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Consolas,monospace\">id</text>\n<text x=\"1152\" y=\"2204.4\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">TINYINT</text>\n</g>\n<rect x=\"776\" y=\"2210.4\" width=\"386\" height=\"23\" rx=\"0\" fill=\"#F4F7FA\" stroke=\"none\" stroke-width=\"1\"/>\n<g data-field=\"name\"><title>风险等级名　VARCHAR(20) NOT NULL UNIQUE</title>\n<text x=\"787\" y=\"2227.4\" fill=\"#006C65\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">U</text>\n<text x=\"830\" y=\"2227.4\" fill=\"#223A50\" font-size=\"17\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Consolas,monospace\">name</text>\n<text x=\"1152\" y=\"2227.4\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">VARCHAR(20)</text>\n</g>\n</g>\n<g id=\"entity-rule_conditions\" data-key=\"rule_conditions\"><title>规则条件  将一项指标及其比较条件绑定到规则。同一规则不重复保存相同条件。</title>\n<rect x=\"774\" y=\"2477.7\" width=\"390\" height=\"191\" rx=\"8\" fill=\"#FFFFFF\" stroke=\"#58AB9E\" stroke-width=\"2\"/>\n<rect x=\"774\" y=\"2477.7\" width=\"390\" height=\"42\" rx=\"8\" fill=\"#006C65\" stroke=\"none\" stroke-width=\"1\"/>\n<rect x=\"774\" y=\"2497.7\" width=\"390\" height=\"22\" rx=\"0\" fill=\"#006C65\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"787\" y=\"2505.7\" fill=\"#FFFFFF\" font-size=\"20\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">规则条件</text>\n<text x=\"1151\" y=\"2505.7\" fill=\"#FFFFFF\" font-size=\"19\" font-weight=\"700\" text-anchor=\"end\" font-family=\"Consolas,monospace\">rule_conditions</text>\n<g data-field=\"id\"><title>条件号　INT AUTO_INCREMENT PRIMARY KEY</title>\n<text x=\"787\" y=\"2540.7\" fill=\"#006C65\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">P</text>\n<text x=\"830\" y=\"2540.7\" fill=\"#223A50\" font-size=\"17\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Consolas,monospace\">id</text>\n<text x=\"1152\" y=\"2540.7\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">INT</text>\n</g>\n<rect x=\"776\" y=\"2546.7\" width=\"386\" height=\"23\" rx=\"0\" fill=\"#F4F7FA\" stroke=\"none\" stroke-width=\"1\"/>\n<g data-field=\"rule_id\"><title>规则号　INT NOT NULL</title>\n<text x=\"787\" y=\"2563.7\" fill=\"#006C65\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">FU</text>\n<text x=\"830\" y=\"2563.7\" fill=\"#223A50\" font-size=\"17\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Consolas,monospace\">rule_id</text>\n<text x=\"1152\" y=\"2563.7\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">INT</text>\n</g>\n<g data-field=\"metric\"><title>指标代码　VARCHAR(16) NOT NULL</title>\n<text x=\"787\" y=\"2586.7\" fill=\"#006C65\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">FU</text>\n<text x=\"830\" y=\"2586.7\" fill=\"#223A50\" font-size=\"17\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Consolas,monospace\">metric</text>\n<text x=\"1152\" y=\"2586.7\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">VARCHAR(16)</text>\n</g>\n<rect x=\"776\" y=\"2592.7\" width=\"386\" height=\"23\" rx=\"0\" fill=\"#F4F7FA\" stroke=\"none\" stroke-width=\"1\"/>\n<g data-field=\"op\"><title>比较符　ENUM(&#x27;&lt;&#x27;,&#x27;&lt;=&#x27;,&#x27;=&#x27;,&#x27;&gt;=&#x27;,&#x27;&gt;&#x27;) NOT NULL</title>\n<text x=\"787\" y=\"2609.7\" fill=\"#006C65\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">U</text>\n<text x=\"830\" y=\"2609.7\" fill=\"#223A50\" font-size=\"17\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Consolas,monospace\">op</text>\n<text x=\"1152\" y=\"2609.7\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">ENUM</text>\n</g>\n<g data-field=\"threshold\"><title>阈值　DECIMAL(5,2) NOT NULL</title>\n<text x=\"787\" y=\"2632.7\" fill=\"#006C65\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">U</text>\n<text x=\"830\" y=\"2632.7\" fill=\"#223A50\" font-size=\"17\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Consolas,monospace\">threshold</text>\n<text x=\"1152\" y=\"2632.7\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">DECIMAL(5,2)</text>\n</g>\n<rect x=\"776\" y=\"2638.7\" width=\"386\" height=\"23\" rx=\"0\" fill=\"#E6F6F1\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"786\" y=\"2655.7\" fill=\"#006C65\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">U (rule_id, metric, op, threshold)</text>\n</g>\n<g id=\"entity-indicators\" data-key=\"indicators\"><title>指标字典  记录四种可用于条件比较的指标、单位和上限。</title>\n<rect x=\"1348\" y=\"2501.2\" width=\"390\" height=\"144\" rx=\"8\" fill=\"#FFFFFF\" stroke=\"#58AB9E\" stroke-width=\"2\"/>\n<rect x=\"1348\" y=\"2501.2\" width=\"390\" height=\"42\" rx=\"8\" fill=\"#006C65\" stroke=\"none\" stroke-width=\"1\"/>\n<rect x=\"1348\" y=\"2521.2\" width=\"390\" height=\"22\" rx=\"0\" fill=\"#006C65\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"1361\" y=\"2529.2\" fill=\"#FFFFFF\" font-size=\"20\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">指标字典</text>\n<text x=\"1725\" y=\"2529.2\" fill=\"#FFFFFF\" font-size=\"19\" font-weight=\"700\" text-anchor=\"end\" font-family=\"Consolas,monospace\">indicators</text>\n<g data-field=\"code\"><title>指标代码　VARCHAR(16) PRIMARY KEY</title>\n<text x=\"1361\" y=\"2564.2\" fill=\"#006C65\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">P</text>\n<text x=\"1404\" y=\"2564.2\" fill=\"#223A50\" font-size=\"17\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Consolas,monospace\">code</text>\n<text x=\"1726\" y=\"2564.2\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">VARCHAR(16)</text>\n</g>\n<rect x=\"1350\" y=\"2570.2\" width=\"386\" height=\"23\" rx=\"0\" fill=\"#F4F7FA\" stroke=\"none\" stroke-width=\"1\"/>\n<g data-field=\"name\"><title>指标名称　VARCHAR(30) NOT NULL UNIQUE</title>\n<text x=\"1361\" y=\"2587.2\" fill=\"#006C65\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">U</text>\n<text x=\"1404\" y=\"2587.2\" fill=\"#223A50\" font-size=\"17\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Consolas,monospace\">name</text>\n<text x=\"1726\" y=\"2587.2\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">VARCHAR(30)</text>\n</g>\n<g data-field=\"max_value\"><title>上限　DECIMAL(5,2) NOT NULL</title>\n<text x=\"1404\" y=\"2610.2\" fill=\"#223A50\" font-size=\"17\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Consolas,monospace\">max_value</text>\n<text x=\"1726\" y=\"2610.2\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">DECIMAL(5,2)</text>\n</g>\n<rect x=\"1350\" y=\"2616.2\" width=\"386\" height=\"23\" rx=\"0\" fill=\"#F4F7FA\" stroke=\"none\" stroke-width=\"1\"/>\n<g data-field=\"unit\"><title>单位　VARCHAR(8) NOT NULL</title>\n<text x=\"1404\" y=\"2633.2\" fill=\"#223A50\" font-size=\"17\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Consolas,monospace\">unit</text>\n<text x=\"1726\" y=\"2633.2\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">VARCHAR(8)</text>\n</g>\n</g>\n<g id=\"entity-measures\" data-key=\"measures\"><title>帮扶措施  可在派发时选择的帮扶措施目录。</title>\n<rect x=\"2496\" y=\"2321.2\" width=\"390\" height=\"98\" rx=\"8\" fill=\"#FFFFFF\" stroke=\"#A58ED0\" stroke-width=\"2\"/>\n<rect x=\"2496\" y=\"2321.2\" width=\"390\" height=\"42\" rx=\"8\" fill=\"#6042A2\" stroke=\"none\" stroke-width=\"1\"/>\n<rect x=\"2496\" y=\"2341.2\" width=\"390\" height=\"22\" rx=\"0\" fill=\"#6042A2\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"2509\" y=\"2349.2\" fill=\"#FFFFFF\" font-size=\"20\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">帮扶措施</text>\n<text x=\"2873\" y=\"2349.2\" fill=\"#FFFFFF\" font-size=\"19\" font-weight=\"700\" text-anchor=\"end\" font-family=\"Consolas,monospace\">measures</text>\n<g data-field=\"id\"><title>措施号　INT AUTO_INCREMENT PRIMARY KEY</title>\n<text x=\"2509\" y=\"2384.2\" fill=\"#6042A2\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">P</text>\n<text x=\"2552\" y=\"2384.2\" fill=\"#223A50\" font-size=\"17\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Consolas,monospace\">id</text>\n<text x=\"2874\" y=\"2384.2\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">INT</text>\n</g>\n<rect x=\"2498\" y=\"2390.2\" width=\"386\" height=\"23\" rx=\"0\" fill=\"#F4F7FA\" stroke=\"none\" stroke-width=\"1\"/>\n<g data-field=\"name\"><title>措施名　VARCHAR(60) NOT NULL UNIQUE</title>\n<text x=\"2509\" y=\"2407.2\" fill=\"#6042A2\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">U</text>\n<text x=\"2552\" y=\"2407.2\" fill=\"#223A50\" font-size=\"17\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Consolas,monospace\">name</text>\n<text x=\"2874\" y=\"2407.2\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">VARCHAR(60)</text>\n</g>\n</g>\n<g id=\"entity-records\" data-key=\"records\"><title>跟踪记录  帮扶人追加的过程记录，每条记录包含当时的完成进度。</title>\n<rect x=\"3070\" y=\"2286.7\" width=\"390\" height=\"167\" rx=\"8\" fill=\"#FFFFFF\" stroke=\"#A58ED0\" stroke-width=\"2\"/>\n<rect x=\"3070\" y=\"2286.7\" width=\"390\" height=\"42\" rx=\"8\" fill=\"#6042A2\" stroke=\"none\" stroke-width=\"1\"/>\n<rect x=\"3070\" y=\"2306.7\" width=\"390\" height=\"22\" rx=\"0\" fill=\"#6042A2\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"3083\" y=\"2314.7\" fill=\"#FFFFFF\" font-size=\"20\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">跟踪记录</text>\n<text x=\"3447\" y=\"2314.7\" fill=\"#FFFFFF\" font-size=\"19\" font-weight=\"700\" text-anchor=\"end\" font-family=\"Consolas,monospace\">records</text>\n<g data-field=\"id\"><title>记录号　INT AUTO_INCREMENT PRIMARY KEY</title>\n<text x=\"3083\" y=\"2349.7\" fill=\"#6042A2\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">P</text>\n<text x=\"3126\" y=\"2349.7\" fill=\"#223A50\" font-size=\"17\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Consolas,monospace\">id</text>\n<text x=\"3448\" y=\"2349.7\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">INT</text>\n</g>\n<rect x=\"3072\" y=\"2355.7\" width=\"386\" height=\"23\" rx=\"0\" fill=\"#F4F7FA\" stroke=\"none\" stroke-width=\"1\"/>\n<g data-field=\"assignment_id\"><title>派发号　INT NOT NULL</title>\n<text x=\"3083\" y=\"2372.7\" fill=\"#6042A2\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">F</text>\n<text x=\"3126\" y=\"2372.7\" fill=\"#223A50\" font-size=\"17\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Consolas,monospace\">assignment_id</text>\n<text x=\"3448\" y=\"2372.7\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">INT</text>\n</g>\n<g data-field=\"content\"><title>跟踪内容　VARCHAR(500) NOT NULL</title>\n<text x=\"3126\" y=\"2395.7\" fill=\"#223A50\" font-size=\"17\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Consolas,monospace\">content</text>\n<text x=\"3448\" y=\"2395.7\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">VARCHAR(500)</text>\n</g>\n<rect x=\"3072\" y=\"2401.7\" width=\"386\" height=\"23\" rx=\"0\" fill=\"#F4F7FA\" stroke=\"none\" stroke-width=\"1\"/>\n<g data-field=\"progress\"><title>进度百分数　TINYINT NOT NULL</title>\n<text x=\"3126\" y=\"2418.7\" fill=\"#223A50\" font-size=\"17\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Consolas,monospace\">progress</text>\n<text x=\"3448\" y=\"2418.7\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">TINYINT</text>\n</g>\n<g data-field=\"created_at\"><title>记录时间　DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP</title>\n<text x=\"3126\" y=\"2441.7\" fill=\"#223A50\" font-size=\"17\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Consolas,monospace\">created_at</text>\n<text x=\"3448\" y=\"2441.7\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">DATETIME</text>\n</g>\n</g>\n<g id=\"entity-feedback\" data-key=\"feedback\"><title>学生反馈  由被帮扶学生提交，评分范围为 1 到 5。</title>\n<rect x=\"3644\" y=\"2286.7\" width=\"390\" height=\"167\" rx=\"8\" fill=\"#FFFFFF\" stroke=\"#A58ED0\" stroke-width=\"2\"/>\n<rect x=\"3644\" y=\"2286.7\" width=\"390\" height=\"42\" rx=\"8\" fill=\"#6042A2\" stroke=\"none\" stroke-width=\"1\"/>\n<rect x=\"3644\" y=\"2306.7\" width=\"390\" height=\"22\" rx=\"0\" fill=\"#6042A2\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"3657\" y=\"2314.7\" fill=\"#FFFFFF\" font-size=\"20\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">学生反馈</text>\n<text x=\"4021\" y=\"2314.7\" fill=\"#FFFFFF\" font-size=\"19\" font-weight=\"700\" text-anchor=\"end\" font-family=\"Consolas,monospace\">feedback</text>\n<g data-field=\"id\"><title>反馈号　INT AUTO_INCREMENT PRIMARY KEY</title>\n<text x=\"3657\" y=\"2349.7\" fill=\"#6042A2\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">P</text>\n<text x=\"3700\" y=\"2349.7\" fill=\"#223A50\" font-size=\"17\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Consolas,monospace\">id</text>\n<text x=\"4022\" y=\"2349.7\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">INT</text>\n</g>\n<rect x=\"3646\" y=\"2355.7\" width=\"386\" height=\"23\" rx=\"0\" fill=\"#F4F7FA\" stroke=\"none\" stroke-width=\"1\"/>\n<g data-field=\"assignment_id\"><title>派发号　INT NOT NULL</title>\n<text x=\"3657\" y=\"2372.7\" fill=\"#6042A2\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">F</text>\n<text x=\"3700\" y=\"2372.7\" fill=\"#223A50\" font-size=\"17\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Consolas,monospace\">assignment_id</text>\n<text x=\"4022\" y=\"2372.7\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">INT</text>\n</g>\n<g data-field=\"content\"><title>反馈内容　VARCHAR(500) NOT NULL</title>\n<text x=\"3700\" y=\"2395.7\" fill=\"#223A50\" font-size=\"17\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Consolas,monospace\">content</text>\n<text x=\"4022\" y=\"2395.7\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">VARCHAR(500)</text>\n</g>\n<rect x=\"3646\" y=\"2401.7\" width=\"386\" height=\"23\" rx=\"0\" fill=\"#F4F7FA\" stroke=\"none\" stroke-width=\"1\"/>\n<g data-field=\"rating\"><title>满意度　TINYINT NOT NULL</title>\n<text x=\"3700\" y=\"2418.7\" fill=\"#223A50\" font-size=\"17\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Consolas,monospace\">rating</text>\n<text x=\"4022\" y=\"2418.7\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">TINYINT</text>\n</g>\n<g data-field=\"created_at\"><title>提交时间　DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP</title>\n<text x=\"3700\" y=\"2441.7\" fill=\"#223A50\" font-size=\"17\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Consolas,monospace\">created_at</text>\n<text x=\"4022\" y=\"2441.7\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">DATETIME</text>\n</g>\n</g>\n<polyline points=\"54,2743 4066,2743\" stroke=\"#DCE5ED\" stroke-width=\"2\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"57,2781 119,2781\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"65,2773 65,2789\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"72,2773 72,2789\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<text x=\"134\" y=\"2789\" fill=\"#49647A\" font-size=\"22\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">恰好 1</text>\n<polyline points=\"244,2781 306,2781\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"252,2773 252,2789\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<circle cx=\"265\" cy=\"2781\" r=\"5.5\" fill=\"#FFFFFF\" stroke=\"#526B80\" stroke-width=\"2.5\"/>\n<text x=\"321\" y=\"2789\" fill=\"#49647A\" font-size=\"22\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">0 或 1</text>\n<polyline points=\"431,2781 493,2781\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"431,2773 445,2781 431,2789\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<circle cx=\"452\" cy=\"2781\" r=\"5.5\" fill=\"#FFFFFF\" stroke=\"#526B80\" stroke-width=\"2.5\"/>\n<text x=\"508\" y=\"2789\" fill=\"#49647A\" font-size=\"22\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">0 或多条</text>\n<text x=\"784\" y=\"2789\" fill=\"#49647A\" font-size=\"22\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">从双竖线端读向圆圈端。连线交叉处没有连接。</text>\n<text x=\"784\" y=\"2830\" fill=\"#49647A\" font-size=\"22\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">唯一键成员可能组成联合约束。完整列定义、检查条件、引用列及索引顺序见数据字典。</text>\n<text x=\"2450\" y=\"2788\" fill=\"#49647A\" font-size=\"22\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">视图  v_latest_snapshot       存储过程  sp_rule_hits</text>\n<text x=\"2450\" y=\"2830\" fill=\"#49647A\" font-size=\"22\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">触发器  tr_alert_transition   tr_snapshot_immutable   tr_snapshot_no_delete</text>\n</svg>\n",
    "PDM_detail": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"1556\" height=\"884\" viewBox=\"0 0 1556 884\">\n<rect x=\"0\" y=\"0\" width=\"1556\" height=\"884\" rx=\"0\" fill=\"#FFFFFF\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"50\" y=\"44\" fill=\"#162F45\" font-size=\"27\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">物理模型    从预警派发到解除审批</text>\n<text x=\"1514\" y=\"44\" fill=\"#49647A\" font-size=\"18\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">P 主键　 F 外键　 U 唯一键成员　I 普通索引成员　? 可空</text>\n<polyline points=\"49,63 1514,63\" stroke=\"#DCE5ED\" stroke-width=\"2\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<g id=\"relation-fk_assign_alert\" data-from=\"alerts\" data-to=\"assignments\"><title>fk_assign_alert   alerts → assignments</title>\n<polyline points=\"441,261 583,261\" stroke=\"#FFFFFF\" stroke-width=\"11\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"441,261 583,261\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"449,253 449,269\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"456,253 456,269\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"575,269 575,253\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<circle cx=\"562\" cy=\"261\" r=\"5.5\" fill=\"#FFFFFF\" stroke=\"#526B80\" stroke-width=\"2.5\"/>\n</g>\n<g id=\"relation-fk_record_assignment\" data-from=\"assignments\" data-to=\"records\"><title>fk_record_assignment   assignments → records</title>\n<polyline points=\"973,261 1115,261\" stroke=\"#FFFFFF\" stroke-width=\"11\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"973,261 1115,261\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"981,253 981,269\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"988,253 988,269\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"1115,269 1101,261 1115,253\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<circle cx=\"1094\" cy=\"261\" r=\"5.5\" fill=\"#FFFFFF\" stroke=\"#526B80\" stroke-width=\"2.5\"/>\n</g>\n<g id=\"relation-fk_feedback_assignment\" data-from=\"assignments\" data-to=\"feedback\"><title>fk_feedback_assignment   assignments → feedback</title>\n<polyline points=\"868.44,379 868.44,472.12 1310,472.12 1310,583.5\" stroke=\"#FFFFFF\" stroke-width=\"11\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"868.44,379 868.44,472.12 1310,472.12 1310,583.5\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"876.44,387 860.44,387\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"876.44,394 860.44,394\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"1302,583.5 1310,569.5 1318,583.5\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<circle cx=\"1310\" cy=\"562.5\" r=\"5.5\" fill=\"#FFFFFF\" stroke=\"#526B80\" stroke-width=\"2.5\"/>\n</g>\n<g id=\"relation-fk_eval_assignment\" data-from=\"assignments\" data-to=\"evaluations\"><title>fk_eval_assignment   assignments → evaluations</title>\n<polyline points=\"778,379 778,583.5\" stroke=\"#FFFFFF\" stroke-width=\"11\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"778,379 778,583.5\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"786,387 770,387\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"786,394 770,394\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"770,583.5 778,569.5 786,583.5\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<circle cx=\"778\" cy=\"562.5\" r=\"5.5\" fill=\"#FFFFFF\" stroke=\"#526B80\" stroke-width=\"2.5\"/>\n</g>\n<g id=\"relation-fk_review_eval\" data-from=\"evaluations\" data-to=\"reviews\"><title>fk_review_eval   evaluations → reviews</title>\n<polyline points=\"583,667 441,667\" stroke=\"#FFFFFF\" stroke-width=\"11\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"583,667 441,667\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"575,675 575,659\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"568,675 568,659\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<polyline points=\"449,659 449,675\" stroke=\"#526B80\" stroke-width=\"2.5\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<circle cx=\"462\" cy=\"667\" r=\"5.5\" fill=\"#FFFFFF\" stroke=\"#526B80\" stroke-width=\"2.5\"/>\n</g>\n<rect x=\"487\" y=\"246\" width=\"50\" height=\"30\" rx=\"0\" fill=\"#FFFFFF\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"512\" y=\"268\" fill=\"#49647A\" font-size=\"19\" font-weight=\"700\" text-anchor=\"middle\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">安排</text>\n<rect x=\"1019\" y=\"246\" width=\"50\" height=\"30\" rx=\"0\" fill=\"#FFFFFF\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"1044\" y=\"268\" fill=\"#49647A\" font-size=\"19\" font-weight=\"700\" text-anchor=\"middle\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">跟踪</text>\n<rect x=\"1064.22\" y=\"457.12\" width=\"50\" height=\"30\" rx=\"0\" fill=\"#FFFFFF\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"1089.22\" y=\"479.12\" fill=\"#49647A\" font-size=\"19\" font-weight=\"700\" text-anchor=\"middle\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">反馈</text>\n<rect x=\"753\" y=\"466.25\" width=\"50\" height=\"30\" rx=\"0\" fill=\"#FFFFFF\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"778\" y=\"488.25\" fill=\"#49647A\" font-size=\"19\" font-weight=\"700\" text-anchor=\"middle\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">评估</text>\n<rect x=\"487\" y=\"652\" width=\"50\" height=\"30\" rx=\"0\" fill=\"#FFFFFF\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"512\" y=\"674\" fill=\"#49647A\" font-size=\"19\" font-weight=\"700\" text-anchor=\"middle\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">送审</text>\n<g id=\"entity-alerts\" data-key=\"alerts\"><title>预警单  每名学生每学期至多一单。复合外键保证定级所用快照与学生、学期一致。</title>\n<rect x=\"51\" y=\"96\" width=\"390\" height=\"330\" rx=\"8\" fill=\"#FFFFFF\" stroke=\"#D49C65\" stroke-width=\"2\"/>\n<rect x=\"51\" y=\"96\" width=\"390\" height=\"42\" rx=\"8\" fill=\"#A04916\" stroke=\"none\" stroke-width=\"1\"/>\n<rect x=\"51\" y=\"116\" width=\"390\" height=\"22\" rx=\"0\" fill=\"#A04916\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"64\" y=\"124\" fill=\"#FFFFFF\" font-size=\"20\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">预警单</text>\n<text x=\"428\" y=\"124\" fill=\"#FFFFFF\" font-size=\"19\" font-weight=\"700\" text-anchor=\"end\" font-family=\"Consolas,monospace\">alerts</text>\n<g data-field=\"id\"><title>预警号　INT AUTO_INCREMENT PRIMARY KEY</title>\n<text x=\"64\" y=\"159\" fill=\"#A04916\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">P</text>\n<text x=\"107\" y=\"159\" fill=\"#223A50\" font-size=\"17\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Consolas,monospace\">id</text>\n<text x=\"429\" y=\"159\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">INT</text>\n</g>\n<rect x=\"53\" y=\"165\" width=\"386\" height=\"23\" rx=\"0\" fill=\"#F4F7FA\" stroke=\"none\" stroke-width=\"1\"/>\n<g data-field=\"student_id\"><title>学生号　INT NOT NULL</title>\n<text x=\"64\" y=\"182\" fill=\"#A04916\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">FU</text>\n<text x=\"107\" y=\"182\" fill=\"#223A50\" font-size=\"17\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Consolas,monospace\">student_id</text>\n<text x=\"429\" y=\"182\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">INT</text>\n</g>\n<g data-field=\"term_id\"><title>学期号　INT NOT NULL</title>\n<text x=\"64\" y=\"205\" fill=\"#A04916\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">FU</text>\n<text x=\"107\" y=\"205\" fill=\"#223A50\" font-size=\"17\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Consolas,monospace\">term_id</text>\n<text x=\"429\" y=\"205\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">INT</text>\n</g>\n<rect x=\"53\" y=\"211\" width=\"386\" height=\"23\" rx=\"0\" fill=\"#F4F7FA\" stroke=\"none\" stroke-width=\"1\"/>\n<g data-field=\"level_id\"><title>当前等级　TINYINT NOT NULL</title>\n<text x=\"64\" y=\"228\" fill=\"#A04916\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">F</text>\n<text x=\"107\" y=\"228\" fill=\"#223A50\" font-size=\"17\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Consolas,monospace\">level_id</text>\n<text x=\"429\" y=\"228\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">TINYINT</text>\n</g>\n<g data-field=\"snapshot_id\"><title>定级快照号　INT NOT NULL</title>\n<text x=\"64\" y=\"251\" fill=\"#A04916\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">F</text>\n<text x=\"107\" y=\"251\" fill=\"#223A50\" font-size=\"17\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Consolas,monospace\">snapshot_id</text>\n<text x=\"429\" y=\"251\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">INT</text>\n</g>\n<rect x=\"53\" y=\"257\" width=\"386\" height=\"23\" rx=\"0\" fill=\"#F4F7FA\" stroke=\"none\" stroke-width=\"1\"/>\n<g data-field=\"status\"><title>处理状态　ENUM(&#x27;pending&#x27;,&#x27;active&#x27;,&#x27;review&#x27;,&#x27;closed&#x27;) NOT NULL DEFAULT &#x27;pending&#x27;</title>\n<text x=\"64\" y=\"274\" fill=\"#A04916\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">I</text>\n<text x=\"107\" y=\"274\" fill=\"#223A50\" font-size=\"17\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Consolas,monospace\">status</text>\n<text x=\"429\" y=\"274\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">ENUM</text>\n</g>\n<g data-field=\"reason\"><title>预警原因　VARCHAR(500) NOT NULL</title>\n<text x=\"107\" y=\"297\" fill=\"#223A50\" font-size=\"17\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Consolas,monospace\">reason</text>\n<text x=\"429\" y=\"297\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">VARCHAR(500)</text>\n</g>\n<rect x=\"53\" y=\"303\" width=\"386\" height=\"23\" rx=\"0\" fill=\"#F4F7FA\" stroke=\"none\" stroke-width=\"1\"/>\n<g data-field=\"created_at\"><title>预警时间　DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP</title>\n<text x=\"107\" y=\"320\" fill=\"#223A50\" font-size=\"17\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Consolas,monospace\">created_at</text>\n<text x=\"429\" y=\"320\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">DATETIME</text>\n</g>\n<g data-field=\"updated_at\"><title>更新时间　DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP</title>\n<text x=\"64\" y=\"343\" fill=\"#A04916\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">I</text>\n<text x=\"107\" y=\"343\" fill=\"#223A50\" font-size=\"17\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Consolas,monospace\">updated_at</text>\n<text x=\"429\" y=\"343\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">DATETIME</text>\n</g>\n<rect x=\"53\" y=\"349\" width=\"386\" height=\"23\" rx=\"0\" fill=\"#F4F7FA\" stroke=\"none\" stroke-width=\"1\"/>\n<g data-field=\"closed_at\"><title>解除时间　DATETIME NULL</title>\n<text x=\"64\" y=\"366\" fill=\"#A04916\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">?</text>\n<text x=\"107\" y=\"366\" fill=\"#223A50\" font-size=\"17\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Consolas,monospace\">closed_at</text>\n<text x=\"429\" y=\"366\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">DATETIME</text>\n</g>\n<rect x=\"53\" y=\"372\" width=\"386\" height=\"23\" rx=\"0\" fill=\"#FFF2E6\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"63\" y=\"389\" fill=\"#A04916\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">U (student_id, term_id)</text>\n<rect x=\"53\" y=\"396\" width=\"386\" height=\"23\" rx=\"0\" fill=\"#FFF2E6\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"63\" y=\"413\" fill=\"#A04916\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">I (status, updated_at)</text>\n</g>\n<g id=\"entity-assignments\" data-key=\"assignments\"><title>派发单  一个预警单至多派发一次。派发单指定帮扶人、措施、计划和截止日期。</title>\n<rect x=\"583\" y=\"143\" width=\"390\" height=\"236\" rx=\"8\" fill=\"#FFFFFF\" stroke=\"#A58ED0\" stroke-width=\"2\"/>\n<rect x=\"583\" y=\"143\" width=\"390\" height=\"42\" rx=\"8\" fill=\"#6042A2\" stroke=\"none\" stroke-width=\"1\"/>\n<rect x=\"583\" y=\"163\" width=\"390\" height=\"22\" rx=\"0\" fill=\"#6042A2\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"596\" y=\"171\" fill=\"#FFFFFF\" font-size=\"20\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">派发单</text>\n<text x=\"960\" y=\"171\" fill=\"#FFFFFF\" font-size=\"19\" font-weight=\"700\" text-anchor=\"end\" font-family=\"Consolas,monospace\">assignments</text>\n<g data-field=\"id\"><title>派发号　INT AUTO_INCREMENT PRIMARY KEY</title>\n<text x=\"596\" y=\"206\" fill=\"#6042A2\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">P</text>\n<text x=\"639\" y=\"206\" fill=\"#223A50\" font-size=\"17\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Consolas,monospace\">id</text>\n<text x=\"961\" y=\"206\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">INT</text>\n</g>\n<rect x=\"585\" y=\"212\" width=\"386\" height=\"23\" rx=\"0\" fill=\"#F4F7FA\" stroke=\"none\" stroke-width=\"1\"/>\n<g data-field=\"alert_id\"><title>预警号　INT NOT NULL UNIQUE</title>\n<text x=\"596\" y=\"229\" fill=\"#6042A2\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">FU</text>\n<text x=\"639\" y=\"229\" fill=\"#223A50\" font-size=\"17\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Consolas,monospace\">alert_id</text>\n<text x=\"961\" y=\"229\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">INT</text>\n</g>\n<g data-field=\"mentor_id\"><title>帮扶人　INT NOT NULL</title>\n<text x=\"596\" y=\"252\" fill=\"#6042A2\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">F</text>\n<text x=\"639\" y=\"252\" fill=\"#223A50\" font-size=\"17\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Consolas,monospace\">mentor_id</text>\n<text x=\"961\" y=\"252\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">INT</text>\n</g>\n<rect x=\"585\" y=\"258\" width=\"386\" height=\"23\" rx=\"0\" fill=\"#F4F7FA\" stroke=\"none\" stroke-width=\"1\"/>\n<g data-field=\"measure_id\"><title>措施号　INT NOT NULL</title>\n<text x=\"596\" y=\"275\" fill=\"#6042A2\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">F</text>\n<text x=\"639\" y=\"275\" fill=\"#223A50\" font-size=\"17\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Consolas,monospace\">measure_id</text>\n<text x=\"961\" y=\"275\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">INT</text>\n</g>\n<g data-field=\"assigned_by\"><title>派发人　INT NOT NULL</title>\n<text x=\"596\" y=\"298\" fill=\"#6042A2\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">F</text>\n<text x=\"639\" y=\"298\" fill=\"#223A50\" font-size=\"17\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Consolas,monospace\">assigned_by</text>\n<text x=\"961\" y=\"298\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">INT</text>\n</g>\n<rect x=\"585\" y=\"304\" width=\"386\" height=\"23\" rx=\"0\" fill=\"#F4F7FA\" stroke=\"none\" stroke-width=\"1\"/>\n<g data-field=\"plan\"><title>帮扶计划　VARCHAR(500) NOT NULL</title>\n<text x=\"639\" y=\"321\" fill=\"#223A50\" font-size=\"17\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Consolas,monospace\">plan</text>\n<text x=\"961\" y=\"321\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">VARCHAR(500)</text>\n</g>\n<g data-field=\"due_date\"><title>计划截止日　DATE NOT NULL</title>\n<text x=\"639\" y=\"344\" fill=\"#223A50\" font-size=\"17\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Consolas,monospace\">due_date</text>\n<text x=\"961\" y=\"344\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">DATE</text>\n</g>\n<rect x=\"585\" y=\"350\" width=\"386\" height=\"23\" rx=\"0\" fill=\"#F4F7FA\" stroke=\"none\" stroke-width=\"1\"/>\n<g data-field=\"created_at\"><title>派发时间　DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP</title>\n<text x=\"639\" y=\"367\" fill=\"#223A50\" font-size=\"17\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Consolas,monospace\">created_at</text>\n<text x=\"961\" y=\"367\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">DATETIME</text>\n</g>\n</g>\n<g id=\"entity-records\" data-key=\"records\"><title>跟踪记录  帮扶人追加的过程记录，每条记录包含当时的完成进度。</title>\n<rect x=\"1115\" y=\"177.5\" width=\"390\" height=\"167\" rx=\"8\" fill=\"#FFFFFF\" stroke=\"#A58ED0\" stroke-width=\"2\"/>\n<rect x=\"1115\" y=\"177.5\" width=\"390\" height=\"42\" rx=\"8\" fill=\"#6042A2\" stroke=\"none\" stroke-width=\"1\"/>\n<rect x=\"1115\" y=\"197.5\" width=\"390\" height=\"22\" rx=\"0\" fill=\"#6042A2\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"1128\" y=\"205.5\" fill=\"#FFFFFF\" font-size=\"20\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">跟踪记录</text>\n<text x=\"1492\" y=\"205.5\" fill=\"#FFFFFF\" font-size=\"19\" font-weight=\"700\" text-anchor=\"end\" font-family=\"Consolas,monospace\">records</text>\n<g data-field=\"id\"><title>记录号　INT AUTO_INCREMENT PRIMARY KEY</title>\n<text x=\"1128\" y=\"240.5\" fill=\"#6042A2\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">P</text>\n<text x=\"1171\" y=\"240.5\" fill=\"#223A50\" font-size=\"17\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Consolas,monospace\">id</text>\n<text x=\"1493\" y=\"240.5\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">INT</text>\n</g>\n<rect x=\"1117\" y=\"246.5\" width=\"386\" height=\"23\" rx=\"0\" fill=\"#F4F7FA\" stroke=\"none\" stroke-width=\"1\"/>\n<g data-field=\"assignment_id\"><title>派发号　INT NOT NULL</title>\n<text x=\"1128\" y=\"263.5\" fill=\"#6042A2\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">F</text>\n<text x=\"1171\" y=\"263.5\" fill=\"#223A50\" font-size=\"17\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Consolas,monospace\">assignment_id</text>\n<text x=\"1493\" y=\"263.5\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">INT</text>\n</g>\n<g data-field=\"content\"><title>跟踪内容　VARCHAR(500) NOT NULL</title>\n<text x=\"1171\" y=\"286.5\" fill=\"#223A50\" font-size=\"17\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Consolas,monospace\">content</text>\n<text x=\"1493\" y=\"286.5\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">VARCHAR(500)</text>\n</g>\n<rect x=\"1117\" y=\"292.5\" width=\"386\" height=\"23\" rx=\"0\" fill=\"#F4F7FA\" stroke=\"none\" stroke-width=\"1\"/>\n<g data-field=\"progress\"><title>进度百分数　TINYINT NOT NULL</title>\n<text x=\"1171\" y=\"309.5\" fill=\"#223A50\" font-size=\"17\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Consolas,monospace\">progress</text>\n<text x=\"1493\" y=\"309.5\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">TINYINT</text>\n</g>\n<g data-field=\"created_at\"><title>记录时间　DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP</title>\n<text x=\"1171\" y=\"332.5\" fill=\"#223A50\" font-size=\"17\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Consolas,monospace\">created_at</text>\n<text x=\"1493\" y=\"332.5\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">DATETIME</text>\n</g>\n</g>\n<g id=\"entity-reviews\" data-key=\"reviews\"><title>解除审批  每份评估至多对应一次审批，保留审批人、时间、决定和意见。</title>\n<rect x=\"51\" y=\"572\" width=\"390\" height=\"190\" rx=\"8\" fill=\"#FFFFFF\" stroke=\"#A58ED0\" stroke-width=\"2\"/>\n<rect x=\"51\" y=\"572\" width=\"390\" height=\"42\" rx=\"8\" fill=\"#6042A2\" stroke=\"none\" stroke-width=\"1\"/>\n<rect x=\"51\" y=\"592\" width=\"390\" height=\"22\" rx=\"0\" fill=\"#6042A2\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"64\" y=\"600\" fill=\"#FFFFFF\" font-size=\"20\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">解除审批</text>\n<text x=\"428\" y=\"600\" fill=\"#FFFFFF\" font-size=\"19\" font-weight=\"700\" text-anchor=\"end\" font-family=\"Consolas,monospace\">reviews</text>\n<g data-field=\"id\"><title>审批号　INT AUTO_INCREMENT PRIMARY KEY</title>\n<text x=\"64\" y=\"635\" fill=\"#6042A2\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">P</text>\n<text x=\"107\" y=\"635\" fill=\"#223A50\" font-size=\"17\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Consolas,monospace\">id</text>\n<text x=\"429\" y=\"635\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">INT</text>\n</g>\n<rect x=\"53\" y=\"641\" width=\"386\" height=\"23\" rx=\"0\" fill=\"#F4F7FA\" stroke=\"none\" stroke-width=\"1\"/>\n<g data-field=\"evaluation_id\"><title>评估号　INT NOT NULL UNIQUE</title>\n<text x=\"64\" y=\"658\" fill=\"#6042A2\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">FU</text>\n<text x=\"107\" y=\"658\" fill=\"#223A50\" font-size=\"17\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Consolas,monospace\">evaluation_id</text>\n<text x=\"429\" y=\"658\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">INT</text>\n</g>\n<g data-field=\"reviewer_id\"><title>审批人　INT NOT NULL</title>\n<text x=\"64\" y=\"681\" fill=\"#6042A2\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">F</text>\n<text x=\"107\" y=\"681\" fill=\"#223A50\" font-size=\"17\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Consolas,monospace\">reviewer_id</text>\n<text x=\"429\" y=\"681\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">INT</text>\n</g>\n<rect x=\"53\" y=\"687\" width=\"386\" height=\"23\" rx=\"0\" fill=\"#F4F7FA\" stroke=\"none\" stroke-width=\"1\"/>\n<g data-field=\"decision\"><title>审批决定　ENUM(&#x27;approve&#x27;,&#x27;reject&#x27;) NOT NULL</title>\n<text x=\"107\" y=\"704\" fill=\"#223A50\" font-size=\"17\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Consolas,monospace\">decision</text>\n<text x=\"429\" y=\"704\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">ENUM</text>\n</g>\n<g data-field=\"comment\"><title>审批意见　VARCHAR(500) NOT NULL</title>\n<text x=\"107\" y=\"727\" fill=\"#223A50\" font-size=\"17\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Consolas,monospace\">comment</text>\n<text x=\"429\" y=\"727\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">VARCHAR(500)</text>\n</g>\n<rect x=\"53\" y=\"733\" width=\"386\" height=\"23\" rx=\"0\" fill=\"#F4F7FA\" stroke=\"none\" stroke-width=\"1\"/>\n<g data-field=\"created_at\"><title>审批时间　DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP</title>\n<text x=\"107\" y=\"750\" fill=\"#223A50\" font-size=\"17\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Consolas,monospace\">created_at</text>\n<text x=\"429\" y=\"750\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">DATETIME</text>\n</g>\n</g>\n<g id=\"entity-evaluations\" data-key=\"evaluations\"><title>效果评估  帮扶人申请解除预警时提交，驳回后可再次评估。</title>\n<rect x=\"583\" y=\"583.5\" width=\"390\" height=\"167\" rx=\"8\" fill=\"#FFFFFF\" stroke=\"#A58ED0\" stroke-width=\"2\"/>\n<rect x=\"583\" y=\"583.5\" width=\"390\" height=\"42\" rx=\"8\" fill=\"#6042A2\" stroke=\"none\" stroke-width=\"1\"/>\n<rect x=\"583\" y=\"603.5\" width=\"390\" height=\"22\" rx=\"0\" fill=\"#6042A2\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"596\" y=\"611.5\" fill=\"#FFFFFF\" font-size=\"20\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">效果评估</text>\n<text x=\"960\" y=\"611.5\" fill=\"#FFFFFF\" font-size=\"19\" font-weight=\"700\" text-anchor=\"end\" font-family=\"Consolas,monospace\">evaluations</text>\n<g data-field=\"id\"><title>评估号　INT AUTO_INCREMENT PRIMARY KEY</title>\n<text x=\"596\" y=\"646.5\" fill=\"#6042A2\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">P</text>\n<text x=\"639\" y=\"646.5\" fill=\"#223A50\" font-size=\"17\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Consolas,monospace\">id</text>\n<text x=\"961\" y=\"646.5\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">INT</text>\n</g>\n<rect x=\"585\" y=\"652.5\" width=\"386\" height=\"23\" rx=\"0\" fill=\"#F4F7FA\" stroke=\"none\" stroke-width=\"1\"/>\n<g data-field=\"assignment_id\"><title>派发号　INT NOT NULL</title>\n<text x=\"596\" y=\"669.5\" fill=\"#6042A2\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">F</text>\n<text x=\"639\" y=\"669.5\" fill=\"#223A50\" font-size=\"17\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Consolas,monospace\">assignment_id</text>\n<text x=\"961\" y=\"669.5\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">INT</text>\n</g>\n<g data-field=\"summary\"><title>评估说明　VARCHAR(500) NOT NULL</title>\n<text x=\"639\" y=\"692.5\" fill=\"#223A50\" font-size=\"17\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Consolas,monospace\">summary</text>\n<text x=\"961\" y=\"692.5\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">VARCHAR(500)</text>\n</g>\n<rect x=\"585\" y=\"698.5\" width=\"386\" height=\"23\" rx=\"0\" fill=\"#F4F7FA\" stroke=\"none\" stroke-width=\"1\"/>\n<g data-field=\"score\"><title>效果评分　TINYINT NOT NULL</title>\n<text x=\"639\" y=\"715.5\" fill=\"#223A50\" font-size=\"17\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Consolas,monospace\">score</text>\n<text x=\"961\" y=\"715.5\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">TINYINT</text>\n</g>\n<g data-field=\"created_at\"><title>申请时间　DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP</title>\n<text x=\"639\" y=\"738.5\" fill=\"#223A50\" font-size=\"17\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Consolas,monospace\">created_at</text>\n<text x=\"961\" y=\"738.5\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">DATETIME</text>\n</g>\n</g>\n<g id=\"entity-feedback\" data-key=\"feedback\"><title>学生反馈  由被帮扶学生提交，评分范围为 1 到 5。</title>\n<rect x=\"1115\" y=\"583.5\" width=\"390\" height=\"167\" rx=\"8\" fill=\"#FFFFFF\" stroke=\"#A58ED0\" stroke-width=\"2\"/>\n<rect x=\"1115\" y=\"583.5\" width=\"390\" height=\"42\" rx=\"8\" fill=\"#6042A2\" stroke=\"none\" stroke-width=\"1\"/>\n<rect x=\"1115\" y=\"603.5\" width=\"390\" height=\"22\" rx=\"0\" fill=\"#6042A2\" stroke=\"none\" stroke-width=\"1\"/>\n<text x=\"1128\" y=\"611.5\" fill=\"#FFFFFF\" font-size=\"20\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">学生反馈</text>\n<text x=\"1492\" y=\"611.5\" fill=\"#FFFFFF\" font-size=\"19\" font-weight=\"700\" text-anchor=\"end\" font-family=\"Consolas,monospace\">feedback</text>\n<g data-field=\"id\"><title>反馈号　INT AUTO_INCREMENT PRIMARY KEY</title>\n<text x=\"1128\" y=\"646.5\" fill=\"#6042A2\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">P</text>\n<text x=\"1171\" y=\"646.5\" fill=\"#223A50\" font-size=\"17\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Consolas,monospace\">id</text>\n<text x=\"1493\" y=\"646.5\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">INT</text>\n</g>\n<rect x=\"1117\" y=\"652.5\" width=\"386\" height=\"23\" rx=\"0\" fill=\"#F4F7FA\" stroke=\"none\" stroke-width=\"1\"/>\n<g data-field=\"assignment_id\"><title>派发号　INT NOT NULL</title>\n<text x=\"1128\" y=\"669.5\" fill=\"#6042A2\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" font-family=\"Consolas,monospace\">F</text>\n<text x=\"1171\" y=\"669.5\" fill=\"#223A50\" font-size=\"17\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Consolas,monospace\">assignment_id</text>\n<text x=\"1493\" y=\"669.5\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">INT</text>\n</g>\n<g data-field=\"content\"><title>反馈内容　VARCHAR(500) NOT NULL</title>\n<text x=\"1171\" y=\"692.5\" fill=\"#223A50\" font-size=\"17\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Consolas,monospace\">content</text>\n<text x=\"1493\" y=\"692.5\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">VARCHAR(500)</text>\n</g>\n<rect x=\"1117\" y=\"698.5\" width=\"386\" height=\"23\" rx=\"0\" fill=\"#F4F7FA\" stroke=\"none\" stroke-width=\"1\"/>\n<g data-field=\"rating\"><title>满意度　TINYINT NOT NULL</title>\n<text x=\"1171\" y=\"715.5\" fill=\"#223A50\" font-size=\"17\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Consolas,monospace\">rating</text>\n<text x=\"1493\" y=\"715.5\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">TINYINT</text>\n</g>\n<g data-field=\"created_at\"><title>提交时间　DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP</title>\n<text x=\"1171\" y=\"738.5\" fill=\"#223A50\" font-size=\"17\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Consolas,monospace\">created_at</text>\n<text x=\"1493\" y=\"738.5\" fill=\"#49647A\" font-size=\"16\" font-weight=\"400\" text-anchor=\"end\" font-family=\"Consolas,monospace\">DATETIME</text>\n</g>\n</g>\n<polyline points=\"48,832 1514,832\" stroke=\"#DCE5ED\" stroke-width=\"2\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\n<text x=\"50\" y=\"864\" fill=\"#49647A\" font-size=\"19\" font-weight=\"400\" text-anchor=\"start\" font-family=\"Arial,Microsoft YaHei,SimHei,sans-serif\">图中仅展开这六张表之间的联系。复合键以括号标出成员，枚举的可选值见数据字典。</text>\n</svg>\n"
  }
};
