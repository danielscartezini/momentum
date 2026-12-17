package org.acme;

import jakarta.persistence.Embeddable;

@Embeddable
public class HabitNote {
    private String date;
    private String tag;
    private String content;

    public HabitNote() {
    }

    public String getDate() {
        return date;
    }

    public void setDate(String date) {
        this.date = date;
    }

    public String getTag() {
        return tag;
    }

    public void setTag(String tag) {
        this.tag = tag;
    }

    public String getContent() {
        return content;
    }

    public void setContent(String content) {
        this.content = content;
    }
}
