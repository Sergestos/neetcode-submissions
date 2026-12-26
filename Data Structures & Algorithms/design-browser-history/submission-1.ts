class BrowserHistory {
    currentTab: BrowserTab;    
    /**
     * @constructor
     * @param {string} homepage
     */
    constructor(homepage: string) {
        this.currentTab = new BrowserTab(homepage);
    }

    /**
     * @param {string} url
     * @return {void}
     */
    visit(url: string): void {
        let prevTab = this.currentTab;
        this.currentTab = new BrowserTab(url, null, prevTab);
        prevTab.next = this.currentTab;        
    }

    /**
     * @param {number} steps
     * @return {string}
     */
    back(steps: number): string {
        let currentStep = steps;
        let tab = this.currentTab;
        while (currentStep > 0) {
            if (tab.prev == null) {
                this.currentTab = tab;
                return tab.url;
            }

            tab = tab.prev;
            --currentStep;
        }

        this.currentTab = tab;
        return tab.url;
    }

    /**
     * @param {number} steps
     * @return {string}
     */
    forward(steps: number): string {
        let currentStep = 0;
        let tab = this.currentTab;
        while (currentStep < steps) {
            if (tab.next == null) {
                this.currentTab = tab;
                return tab.url;
            }
            
            tab = tab.next;
            currentStep++;
        }

        this.currentTab = tab;
        return tab.url;
    }
}

class BrowserTab {
    url: string | null;
    next: BrowserTab | null;
    prev: BrowserTab | null;

    constructor(url, next = null, prev = null) {
        this.url = url;
        this.next = next;
        this.prev = prev;
    }
}
