declare namespace lui {
}
declare namespace lui.cloak {
}
declare namespace lui {
    interface IConfig {
        parentTagIdClass?: string;
        parentElt?: ng.IAugmentedJQuery;
        prefix?: string;
        startTop?: number;
        okLabel?: string;
        cancelLabel?: string;
        canDismissConfirm?: boolean;
        cropLabel?: string;
        noCropLabel?: string;
    }
    interface IConfigProvider {
        setConfig(config: IConfig): void;
    }
}
declare namespace lui.config {
}
declare namespace lui.datepicker {
    class CalendarDate {
        date: moment.Moment;
        disabled: boolean;
        selected: boolean;
        start: boolean;
        end: boolean;
        inBetween: boolean;
        customClass: string;
        constructor(date: moment.Moment);
    }
    class Calendar {
        date: moment.Moment;
        currentYear: boolean;
        weeks: CalendarWeek[];
        months: CalendarDate[];
        years: CalendarDate[];
        constructor(date: moment.Moment);
    }
    class CalendarWeek {
        days: CalendarDay[];
    }
    class CalendarDay extends CalendarDate {
        dayNum: number;
        empty: boolean;
        constructor(date: moment.Moment);
    }
    class Shortcut {
        label: string;
        date: moment.Moment | Date | string;
    }
    enum CalendarMode {
        Days = 0,
        Months = 1,
        Years = 2
    }
    interface ICalendarScope extends ng.IScope {
        customClass: (date: moment.Moment, mode?: CalendarMode) => string;
        displayedMonths: string;
        min: any;
        max: any;
        mode: CalendarMode;
        minMode: string;
        dayLabels: string[];
        calendars: Calendar[];
        direction: string;
        selectDay(day: CalendarDate): void;
        selectMonth(day: CalendarDate): void;
        selectYear(day: CalendarDate): void;
        selectShortcut(shortcut: Shortcut): void;
        previous(): void;
        next(): void;
        switchToMonthMode(): void;
        switchToYearMode(): void;
        onMouseEnter(day: CalendarDay, $event?: ng.IAngularEvent): void;
        onMouseLeave(day: CalendarDay, $event?: ng.IAngularEvent): void;
    }
    interface ICalendarValidators extends ng.IModelValidators {
        min: (modelValue: any, viewValue: any) => boolean;
        max: (modelValue: any, viewValue: any) => boolean;
        customClass?: (modelValue: any, viewValue: any) => boolean;
    }
}
declare namespace lui.datepicker {
    abstract class CalendarController {
        protected calendarCnt: number;
        protected currentDate: moment.Moment;
        protected $scope: ICalendarScope;
        protected $log: ng.ILogService;
        protected selected: moment.Moment;
        protected start: moment.Moment;
        protected end: moment.Moment;
        protected min: moment.Moment;
        protected max: moment.Moment;
        protected minMode: CalendarMode;
        constructor($scope: ICalendarScope, $log: ng.ILogService);
        setCalendarCnt(cntStr?: string, inAPopover?: boolean): void;
        protected constructCalendars(): Calendar[];
        protected constructDayLabels(): string[];
        protected assignClasses(): void;
        protected abstract selectDate(date: moment.Moment): void;
        private setMinMode;
        private assignDayClasses;
        private assignMonthClasses;
        private assignYearClasses;
        private initCalendarScopeMethods;
        private constructCalendar;
        private constructDates;
        private constructWeeks;
        private constructWeek;
        private extractDays;
        private extractMonths;
        private extractYears;
        private changeCurrentDate;
    }
}
declare namespace lui.datepicker {
}
declare namespace lui.datepicker {
}
declare namespace lui.departmentpicker {
    interface IDepartmentPickerFilters extends ng.IFilterService {
        (name: "departmentFilter"): (departments: IDepartment[], clue: string) => IDepartment[];
    }
    function DepartmentFilter(): ((departments: IDepartment[], clue: string) => IDepartment[]);
}
declare namespace lui.departmentpicker {
    interface IDepartment {
        id: number;
        name: string;
        ancestorsLabel?: string;
        level?: number;
        hasChild?: boolean;
    }
    interface ITree<T> {
        node: IDepartment;
        children: ITree<T>[];
    }
    type IDepartmentTree = ITree<IDepartment>;
}
declare namespace lui.departmentpicker {
    const MAGIC_PAGING = 15;
    class LuidDepartmentPickerController {
        static IID: string;
        static $inject: Array<string>;
        private $scope;
        private $filter;
        private departmentPickerService;
        private ngModelCtrl;
        private departments;
        constructor($scope: ILuidDepartmentPickerScope, $filter: IDepartmentPickerFilters, departmentPickerService: IDepartmentPickerService);
        setNgModelCtrl(ngModelCtrl: ng.INgModelController): void;
        private initScope;
        private initDepartments;
        private filterDepartments;
        private setViewValue;
    }
}
declare namespace lui.departmentpicker {
}
declare namespace lui.departmentpicker {
    interface ILuidDepartmentPickerScope extends ng.IScope {
        internal: {
            selectedDepartment: IDepartment;
        };
        departmentsToDisplay: IDepartment[];
        onDropdownToggle(isOpen: boolean): void;
        selectDepartment(): void;
        getLevel(department: IDepartment): Array<{}>;
        loadMore(clue: string): void;
        search(clue: string): void;
    }
}
declare namespace lui.departmentpicker {
    interface IDepartmentPickerService {
        getDepartments(): ng.IPromise<IDepartment[]>;
    }
}
declare namespace lui {
    interface IFilterService extends ng.IFilterService {
        (name: "luifDuration"): (input: any, showSign?: boolean, unit?: string, precision?: string) => string;
        (name: "luifPlaceholder"): (input: any, placeholder: string) => string;
        (name: "luifFriendlyRange"): (input: IPeriod, excludeEnd?: boolean, trads?: Object) => string;
        (name: "luifDefaultCode"): (input: string) => string;
        (name: "luifStripAccents"): (input: string) => string;
    }
    interface IPeriod {
        start?: moment.Moment | string | Date;
        startsOn?: moment.Moment | string | Date;
        startsAt?: moment.Moment | string | Date;
        end?: moment.Moment | string | Date;
        endsOn?: moment.Moment | string | Date;
        endsAt?: moment.Moment | string | Date;
    }
    class Period implements IPeriod {
        start: moment.Moment;
        end: moment.Moment;
        constructor(unformatted: IPeriod, formatter?: IFormatter<moment.Moment>);
    }
}
declare namespace Lui.Filters {
}
declare namespace Lui {
}
declare namespace lui {
    interface IField {
        key: string;
        type: string;
        className?: string;
        templateOptions?: ITemplateOptions;
    }
    interface ITemplateOptions {
        label?: string;
        helper?: string;
        required?: boolean;
        disabled?: boolean;
        display?: string;
        placeholder?: number | string;
        style?: string;
        requiredError?: string;
        emailError?: string;
        ibanError?: string;
        rows?: number;
        choices?: {
            label: string | number;
        }[];
        api?: string;
        filter?: string;
        allowClear?: boolean;
    }
}
declare namespace lui.apiselect {
}
declare namespace lui.apiselect {
    interface IStandardApiResource {
        id: string | number;
        name: string;
    }
    class StandardApiService {
        static IID: string;
        static $inject: Array<string>;
        private $http;
        constructor($http: angular.IHttpService);
        get(clue: string, api: string, additionalFilter?: string, paging?: string, order?: string): ng.IPromise<IStandardApiResource[]>;
    }
}
declare namespace lui.iban {
    interface IbanChecker {
        isValid(value: string): boolean;
    }
    class LuidIbanController {
        static IID: string;
        static $inject: Array<string>;
        private $scope;
        private ngModelCtrl;
        private countryInput;
        private controlInput;
        private bbanInput;
        private ibanChecker;
        constructor($scope: ILuidIbanScope, iban: IbanChecker);
        setNgModelCtrl(ngModelCtrl: ng.INgModelController): void;
        setInputs(elt: ng.IAugmentedJQuery): void;
        private initScope;
        private getViewValue;
        private setViewValue;
        private setTouched;
        private focusCountryInput;
        private focusControlInput;
    }
}
declare namespace lui.iban {
    class LuidIban implements ng.IDirective {
        static IID: string;
        restrict: string;
        templateUrl: string;
        require: string[];
        controller: string;
        scope: {};
        static factory(): angular.IDirectiveFactory;
        link(scope: ILuidIbanScope, element: angular.IAugmentedJQuery, attrs: angular.IAttributes & {
            isRequired: boolean;
        }, ctrls: [LuidIbanController, ng.INgModelController]): void;
    }
}
declare namespace lui.iban {
    interface ILuidIbanScope extends ng.IScope {
        countryCode: string;
        controlKey: string;
        bban: string;
        bbanMappings: {
            [key: number]: ($event: ng.IAngularEvent) => void;
        };
        controlKeyMappings: {
            [key: number]: ($event: ng.IAngularEvent) => void;
        };
        updateValue(): void;
        pasteIban(event: ClipboardEvent | JQueryEventObject): void;
        selectInput(event: JQueryEventObject): void;
        setTouched(): void;
    }
}
declare namespace lui.iban {
    interface ILuidIbanValidators extends ng.IModelValidators {
        iban: () => boolean;
        maxlength: () => boolean;
    }
}
declare namespace lui.iban {
    class LuidSelectNext implements ng.IDirective {
        static IID: string;
        restrict: string;
        static factory(): angular.IDirectiveFactory;
        link(scope: ng.IScope, element: ng.IAugmentedJQuery, attrs: ng.IAttributes): void;
    }
}
declare namespace lui {
    interface IFile {
        id?: string;
        name?: string;
        href: string;
    }
}
declare namespace lui.imagepicker {
    class LuidImageCropper implements angular.IDirective {
        static IID: string;
        controller: string;
        restrict: string;
        scope: {
            onCropped: string;
            onCancelled: string;
            croppingRatio: string;
            croppingDisabled: string;
        };
        static Factory(): angular.IDirectiveFactory;
        constructor();
        link: ng.IDirectiveLinkFn;
    }
}
declare namespace lui.imagepicker {
}
declare namespace lui.imagepicker {
}
declare namespace lui {
    interface INotifyService {
        error(message: string, details?: string): void;
        warning(message: string, details?: string): void;
        success(message: string, details?: string): void;
        alert(message: string, okLabel?: string, cancelLabel?: string): ng.IPromise<boolean>;
        confirm(message: string, okLabel?: string, cancelLabel?: string): ng.IPromise<boolean>;
        loading(loadingPromise: ng.IPromise<string>, message?: string, cancelFn?: () => void): void;
    }
}
declare namespace lui.notify {
    class NotifyService implements INotifyService {
        static IID: string;
        static $inject: Array<string>;
        private $q;
        private $log;
        private $rootScope;
        private $timeout;
        private $uibModal;
        private cgNotify;
        private luisConfig;
        constructor(notify: any, $q: angular.IQService, $log: ng.ILogService, $rootScope: ng.IRootScopeService, $timeout: ng.ITimeoutService, $uibModal: ng.ui.bootstrap.IModalService, luisConfig: IConfig);
        error(message: string, details?: string): void;
        warning(message: string, details?: string): void;
        success(message: string, details?: string): void;
        alert(message: string, okLabel?: string, cancelLabel?: string): ng.IPromise<boolean>;
        confirm(message: string, okLabel?: string, cancelLabel?: string): ng.IPromise<boolean>;
        loading(loadingPromise: ng.IPromise<string>, message?: string, cancelFn?: () => void): void;
        private openModal;
    }
}
declare namespace lui.progressbar {
}
declare namespace lui {
    interface IProgressBarService {
        addProgressBar(palette?: string): void;
        startListening(httpRequestMethods?: string[]): void;
        stopListening(): void;
        isListening(): boolean;
        getHttpRequestMethods(): string[];
        start(): void;
        complete(): void;
    }
}
declare namespace lui.progressbar {
}
declare namespace lui.tablegrid {
    interface ITree {
        node: IHeader;
        children: ITree[];
    }
    interface IHeader {
        label: string;
        filterType?: FilterType;
        hidden?: boolean;
        width?: number;
        fixed?: boolean;
        colspan?: number;
        rowspan?: number;
        textAlign?: string;
        preserveLineBreaks?: boolean;
        getValue(object: any): string;
        getOrderByValue?(object: any): any;
        getFilterValue?(object: any): any;
    }
    interface IBrowseResult {
        depth?: number;
        subChildren?: number;
        subDepth?: number;
        tree: ITree;
    }
    enum FilterType {
        NONE = 0,
        TEXT = 1,
        SELECT = 2,
        MULTISELECT = 3
    }
}
declare namespace lui.tablegrid {
    class LuidTableGridController {
        static IID: string;
        static $inject: Array<string>;
        constructor($filter: IFilterService, $scope: IDataGridScope, $translate: angular.translate.ITranslateService, $timeout: ng.ITimeoutService);
    }
}
declare namespace lui.tablegrid {
    interface ILuidTableGridAttributes extends ng.IAttributes {
        height: string;
        heightType: string;
        selectable: boolean;
    }
    class LuidTableGridHeightType {
        static GLOBAL: string;
        static BODY: string;
        static isTypeExisting(type: string): Boolean;
    }
    class LuidTableGrid implements angular.IDirective {
        static defaultHeight: number;
        static IID: string;
        controller: string;
        restrict: string;
        scope: {
            header: string;
            height: string;
            datas: string;
            selectable: string;
            defaultOrder: string;
            onRowClick: string;
            heightType: string;
        };
        templateUrl: string;
        private $timeout;
        static Factory(): angular.IDirectiveFactory;
        constructor($timeout: ng.ITimeoutService);
        link: ng.IDirectiveLinkFn;
    }
}
declare namespace lui.tablegrid {
}
declare namespace lui.tablegrid {
    interface IDataGridScope extends angular.IScope {
        FilterTypeEnum: {
            NONE: FilterType;
            TEXT: FilterType;
            SELECT: FilterType;
            MULTISELECT: FilterType;
        };
        header: ITree;
        datas: any[];
        selectable: boolean;
        defaultOrder: string;
        allChecked: any;
        bodyRows: IHeader[][];
        colDefinitions: IHeader[];
        existFixedRow: boolean;
        filters: {
            header: IHeader;
            selectValues: string[];
            currentValues: string[];
        }[];
        filteredAndOrderedRows: any[];
        headerRows: IHeader[][];
        isSelectable: boolean;
        lockedWidth: number;
        masterCheckBoxCssClass: string;
        scrollableRowDefinition: IHeader[];
        selected: {
            orderBy: IHeader;
            reverse: boolean;
        };
        visibleRows: any[];
        initFilter: () => void;
        onCheckBoxChange: () => void;
        onMasterCheckBoxChange: () => void;
        internalRowClick: (event: any, row: any) => void;
        onRowClick: (row: any) => void;
        orderBySelectedHeader: () => void;
        refresh: () => void;
        resizedHeaders: () => void;
        stripHtml: (html: string) => string;
        updateFilteredRows: () => void;
        updateOrderedRows: (header: IHeader) => void;
        updateViewAfterFiltering: () => void;
        updateViewAfterOrderBy: () => void;
    }
}
declare namespace lui.translate {
    /**
     * Single source of truth for the languages supported by the lui translation directives
     * (luid-translations-list and luid-translations), with their associated culture codes.
     * The keys order defines the display order of the languages.
     */
    const LANGUAGES_TO_CODE: {
        [language: string]: number;
    };
    /** All the supported languages labels, derived from LANGUAGES_TO_CODE */
    const AVAILABLE_LANGUAGES: string[];
    /** Used to convert culture codes to their associated labels, derived from LANGUAGES_TO_CODE */
    const CODES_TO_LANGUAGES: {
        [code: number]: string;
    };
    /**
     * Registers an extra language at runtime, e.g. once the consuming app
     * has checked a feature flag (cf "enable-polish-culture").
     */
    function addLanguage(language: string, code: number): void;
    /** Unregisters a language added with addLanguage. */
    function removeLanguage(language: string): void;
    class CulturedList {
        culture: string;
        originalId: number;
        values: ICulturedValue[];
        constructor(culture: string);
    }
    interface ICulturedValue {
        value: string;
        originalLuccaCulturedLabelId?: number;
        originalLuccaTranslationId?: number;
    }
    /** Represents the Lucca proprietary format */
    interface ILuccaTranslation {
        id: number;
        culturedLabels: ILuccaCulturedLabel[];
    }
    /** Represents an entry of the Lucca proprietary format */
    interface ILuccaCulturedLabel {
        id: number;
        cultureCode: number;
        value: string;
        translationId: number;
    }
}
declare namespace lui.translate {
    class LuidTranslationsListController {
        static IID: string;
        static $inject: string[];
        private $scope;
        constructor($scope: ILuidTranslationsListScope, $translate: ng.translate.ITranslateService, $timeout: ng.ITimeoutService);
    }
}
declare namespace lui.translate {
}
declare namespace lui.translate {
    interface ILuidTranslationsListScope extends ng.IScope {
        /** List of all the available cultures */
        cultures: string[];
        /** The users preferred culture (displayed first in the tabs) */
        currentCulture: string;
        /** The selected culture */
        selectedCulture: string;
        /** ViewModel : Dictionary containing all the value which are currently displayed, ordered by culture */
        values: _.Dictionary<CulturedList>;
        /** Indicates if the user can modify the values */
        isDisabled: boolean;
        /** Used to detect when the user presses the Enter key */
        addValueOnEnter: {
            [key: number]: ($event: JQueryEventObject) => void;
        };
        /** Identifier used to add unique Ids to the inputs of the directive */
        uniqueId: string;
        /**
         * Changes the active culture tab
         * @param {string} culture The culture which will become active
         */
        selectCulture(culture: string): void;
        /** Add a new value to each entry of the `values` dictionary */
        addValue(): void;
        /** Add a new value to each entry of the `values` dictionary and focus on the current culture new input */
        addValueAndFocus(): void;
        /**
         * Call back method called before a value deletion
         */
        deletionCallback(): ng.IPromise<boolean>;
        /**
         * Delete a value. The value is deleted in each entry of the `values` dictionary
         * @param {number} index The index of the value you want to delete
         */
        deleteValue(index: number): void;
        /** Indicates if the user can add a new value */
        isAddValueDisabled(): boolean;
        /**
         * Called when the users paste something into an input
         * @param {ClipBoardEvent} event The copy/paste event
         * @param {number} index The index of the input where something was pasted
         */
        onPaste(event: ClipboardEvent | JQueryEventObject, index: number): void;
        /**
         * Returns the placeholder for the input at the specified index, for the specified culture
         * @param {string} culture The culture for which you want a placeholder
         * @param {number} index The index of the input for which you want a placeholder
         */
        getPlaceholder(culture: string, index: number): string;
        /** Called when the users changes the text of an input. This method is set inside the directive file and calls ngModelCtrl.$setViewValue() */
        onInputValueChanged(): void;
        /** Generates a unique identifier for the inputs displayed in the directive */
        getUniqueId(culture: string, index: number): string;
    }
}
declare namespace lui.userpicker {
}
declare namespace lui.userpicker {
    interface IUserLookup {
        id: number;
        firstName: string;
        lastName: string;
        employeeNumber: string;
        dtContractStart: string;
        dtContractEnd?: string;
        /** Indicates if dtContractEnd < today */
        hasLeft?: boolean;
        /** String containing potential additional information about the user. Can be empty */
        info?: string;
        /** Indicates if the user has homonyms */
        hasHomonyms?: boolean;
        /** Array containing the properties used to differentiate the users who have homonyms. Can be empty. */
        additionalProperties?: IHomonymProperty[];
    }
    /**
     * Interface depicting a property
     */
    interface IHomonymProperty {
        /** The key used to fetch the translation of the property */
        translationKey: string;
        /** The name of the property. Ensure it means something for the API: it will be used to fetch the value attribute. */
        name: string;
        /** The name of the icon used to display the property */
        icon: string;
        /** The actual value of the property */
        value?: string;
    }
}
declare namespace lui.userpicker {
    /**
     * Number of user fetched each time the API is called.
     *
     * **Warning**: if the value is to low, the scrollbar will not show up
     * in the user picker, and the user will not be able to load more users.
     */
    const MAGIC_PAGING = 15;
    const MAX_SEARCH_LIMIT = 10000;
    /**
     * Controller of the luid-user-picker directive as well as the luid-user-picker-multiple directive.
     */
    class LuidUserPickerController {
        static IID: string;
        static $inject: Array<string>;
        private $scope;
        private $q;
        private userPickerService;
        /** Indicates if the controller controls a user-picker or a user-picker-multiple directive */
        private clue;
        constructor($scope: ILuidUserPickerScope, $q: ng.IQService, userPickerService: IUserPickerService);
        /**
         * Initialize the functions of the scope.
         */
        private initializeScope;
        /**
         * Fetches most of the additional properties given in the attributes of the directive (custom-info, customInfoAsync, etc).
         * Also handles homonyms.
         */
        private tidyUp;
        private refresh;
        private getUsers;
        private tidyUpAndAssign;
        /**
         * Clean $scope.users and reset the last paging offset.
         */
        private resetUsers;
        /**
         * Update the filters string given to the service.
         * @param {string} clue what the users wrote in the search input
         */
        private getFilter;
    }
}
declare namespace lui.userpicker {
}
declare namespace lui.userpicker {
}
declare namespace lui.userpicker {
    interface ILuidUserPickerScope extends ng.IScope {
        placeholder: string;
        allowClear: boolean;
        /** Indicates if the user-picker has to display the former employees */
        showFormerEmployees: boolean;
        /** Indicates if the user-picker has to filter also by employee number */
        searchByEmployeeNumber: boolean;
        /** Indicates if the user-picker has to filter also by legal Entities */
        legalEntityIds: number[];
        /** Indicates if the connected user has to displayed first in the dropdown */
        displayMeFirst: boolean;
        /** Indicates if the control is disabled or not */
        controlDisabled: boolean;
        /** List of properties used to differentiate the homonyms users */
        homonymsProperties: IHomonymProperty[];
        /** Custom http service given to the user-picker service */
        customHttpService: ng.IHttpService;
        /** The set of results should have access to the application matching this id */
        appId: number;
        /** list of operations that the set of results should support for the given application */
        operations: string[];
        /** List of users ids that must be displayed even if they shouldn't be because of the given appID and operations */
        bypassOperationsFor: number[];
        /** If true, adds an option `all users` with id = -1 */
        displayAllUsers: boolean;
        /** Callback called when a user is selected */
        onSelect: () => any;
        /** Callback called when a user is unselected */
        onRemove: () => any;
        /**
         * Function that filters users. For a given user, returns if he should be kept in the set of results or not.
         * @param {IUserLookup} user The user you want to filter.
         */
        customFilter: (user: IUserLookup) => boolean;
        /**
         * Function that will return the information to display next to each user.
         * @param {IUserLookup} user The user for whom you need custom information.
         */
        customInfo: (user: IUserLookup) => string;
        /**
         * Same idea than custom-info, except that the information is fetched asynchronously.
         * @param {IUserLookup} user The user for whom you need custom information.
         */
        customInfoAsync: (user: IUserLookup) => ng.IPromise<string>;
        users: IUserLookup[];
        lastPagingOffset: number;
        myId: number;
        apiUrl: string;
        selectedUser: IUserLookup;
        loadingMore: boolean;
        selectedUsers: IUserLookup[];
        find(search: string): void;
        loadMore(): void;
        onOpen(isOpen: boolean): void;
    }
}
declare namespace lui.userpicker {
    interface IUserPickerService {
        /** Get the Id of the current connected user */
        getMyId(): ng.IPromise<number>;
        /** Get the informations of the current connected users */
        getMe(): ng.IPromise<IUserLookup>;
        /**
         * Analyzes an array of users and returns an array containing all the homonyms users
         * @param {IUserLookup[]} user the array of users to analyze
         */
        getHomonyms(users: IUserLookup[]): IUserLookup[];
        /**
         * Fetches all the users
         * @param {string} filters filter given to the API request
         */
        getUsers(filters: string, paging?: number, offset?: number): ng.IPromise<IUserLookup[]>;
        /**
         * Fetches additional properties for the given user
         * @param {IUserLookup} user the user you want additionalProperties
         * @param {ISimpleProperty[]} properties array of the properties you want to fetch
         */
        getAdditionalProperties(user: IUserLookup, properties: IHomonymProperty[]): ng.IPromise<IHomonymProperty[]>;
        getUsersByIds(ids: number[]): ng.IPromise<IUserLookup[]>;
        getUserById(id: number): ng.IPromise<IUserLookup>;
        /**
         * Removes the potential useless additional properties of an array of users who have homonyms.
         * If two homonyms have an additional property with the same value, this property will be removed.
         * @param {IUserLookup[]} users Array containing the users who have homonyms.
         */
        reduceAdditionalProperties(users: IUserLookup[]): IUserLookup[];
        setCustomHttpService(httpService: ng.IHttpService): void;
    }
}
declare namespace lui {
    interface IFormatter<T> {
        parseValue(value: any): T;
        formatValue(value: T): any;
    }
}
declare namespace lui.formatter {
    class MomentFormatter implements IFormatter<moment.Moment> {
        private format;
        constructor(format?: string);
        parseValue(value: any): moment.Moment;
        formatValue(value: moment.Moment): any;
        private parseMoment;
        private parseDate;
        private parseString;
        private formatMoment;
        private formatDate;
        private formatString;
    }
}
declare namespace lui.popover {
    interface IPopoverController {
        toggle($event?: ng.IAngularEvent): void;
        open($event?: ng.IAngularEvent): void;
        close($event?: ng.IAngularEvent): void;
    }
    interface IClickoutsideTriggerScope extends ng.IScope {
        popover: {
            isOpen: boolean;
        };
    }
    class ClickoutsideTrigger implements IPopoverController {
        open: ($event?: ng.IAngularEvent) => void;
        close: ($event?: ng.IAngularEvent) => void;
        private elt;
        private body;
        private $scope;
        private clickedOutside;
        constructor(elt: angular.IAugmentedJQuery, $scope: IClickoutsideTriggerScope, clickedOutside?: () => void);
        toggle($event?: ng.IAngularEvent): void;
    }
}
declare namespace lui.scroll {
}
declare namespace lui {
    interface IUploaderService {
        postFromUrl(url: string, fileName: string): ng.IPromise<IFile>;
        postDataURI(dataURI: string, fileName: string): ng.IPromise<IFile>;
        postBlob(blob: Blob, fileName: string): ng.IPromise<IFile>;
    }
}
declare namespace lui.upload {
}
